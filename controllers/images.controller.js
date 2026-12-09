import path from 'path'
import { supabase } from '../database/supabase.js'

const BUCKET_NAME = 'lore-images'

const ALLOWED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif'])

const MIME_TO_EXT = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
}

const sanitizeSegment = (value, fallback) => {
  const cleaned = (value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-_]/g, '')
  return cleaned || fallback
}

const sanitizeFolderPath = (value, fallback) => {
  const segments = String(value || '')
    .split('/')
    .map((part) => sanitizeSegment(part, ''))
    .filter(Boolean)
  return segments.length > 0 ? segments.join('/') : fallback
}

export const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      const error = new Error('No se recibió ninguna imagen.')
      error.statusCode = 400
      throw error
    }

    const safeFolder = sanitizeFolderPath(req.body?.folder, 'general')
    const origExt = path.extname(req.file.originalname)
    const rawExt = origExt.toLowerCase()
    const ext = ALLOWED_EXTS.has(rawExt)
      ? rawExt
      : MIME_TO_EXT[req.file.mimetype] || '.png'
    const baseName = sanitizeSegment(
      path.basename(req.file.originalname, origExt),
      `image-${Date.now()}`,
    )

    const filePath = `${safeFolder}/${baseName}${ext}`

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      })

    if (uploadError) {
      const isConflict =
        uploadError.statusCode === '409' ||
        uploadError.status === 409 ||
        uploadError.code === 'ResourceAlreadyExists'

      if (isConflict) {
        const conflictError = new Error(
          `Ya existe una imagen con el nombre "${baseName}${ext}" en la carpeta "${safeFolder}".`,
        )
        conflictError.statusCode = 409
        throw conflictError
      }
      throw uploadError
    }

    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath)

    res.status(201).json({
      success: true,
      data: {
        path: filePath,
        url: data.publicUrl,
      },
    })
  } catch (error) {
    next(error)
  }
}

export const listImages = async (req, res, next) => {
  try {
    const rawFolder = req.query.folder ? String(req.query.folder) : ''
    const folder = rawFolder ? sanitizeFolderPath(rawFolder, '') : ''

    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .list(folder, {
        limit: 100,
        sortBy: { column: 'name', order: 'asc' },
      })

    if (error) throw error

    const folders = []
    const files = []

    for (const item of data || []) {
      if (item.name === '.emptyFolderPlaceholder') continue

      if (item.id === null) {
        folders.push(item.name)
      } else {
        const filePath = folder ? `${folder}/${item.name}` : item.name
        const { data: urlData } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(filePath)

        files.push({
          name: item.name,
          path: filePath,
          url: urlData.publicUrl,
          size: item.metadata?.size ?? null,
          mimetype: item.metadata?.mimetype ?? null,
          updated_at: item.updated_at,
        })
      }
    }

    res.status(200).json({
      success: true,
      data: {
        folder: folder || null,
        folders,
        files,
      },
    })
  } catch (error) {
    next(error)
  }
}
