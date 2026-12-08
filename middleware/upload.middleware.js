import multer from 'multer'

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
])

const storage = multer.memoryStorage()

export const uploadSingleImage = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      const error = new Error(
        'Formato no permitido. Solo se aceptan imágenes (JPEG, PNG, WEBP, GIF).',
      )
      error.statusCode = 400
      return cb(error)
    }
    cb(null, true)
  },
}).single('image')
