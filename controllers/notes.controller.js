/* eslint-disable camelcase */
import { supabase } from '../database/supabase.js'

// Get all notes

export const getNotes = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('notes')
      .select('id, slug, title, categoria, resumen')

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

// Get note by ID
// http://localhost:5500/api/v1/note/noteId

export const getNote = async (req, res, next) => {
  const { noteId } = req.params
  try {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('id', noteId)

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

// Get asociated Notes

export const getAsociatedNote = async (req, res, next) => {
  const { note_slug } = req.params
  try {
    const { data, error } = await supabase
      .from('notes')
      .select('id, title, resumen')
      .ilike('categoria', `%${note_slug}%`)

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

// POST new Note

export const newNote = async (req, res, next) => {
  try {
    const {
      slug,
      title,
      categoria,
      nivel,
      resumen,
      content_md,
      cover_image,
      images,
    } = req.body
    const { data, error } = await supabase
      .from('notes')
      .insert({
        slug,
        title,
        categoria,
        nivel,
        resumen,
        content_md,
        ...(cover_image !== undefined && { cover_image }),
        ...(images !== undefined && { images }),
      })
      .select()
      .single()

    if (error) throw error

    res.status(201).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

// Update Note

export const updateNote = async (req, res, next) => {
  try {
    const UpdatedNote = req.body
    const { noteId } = req.params

    const { data, error } = await supabase
      .from('notes')
      .update(UpdatedNote)
      .eq('id', noteId)
      .select()
      .single()

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

// Delete note

export const deleteNote = async (req, res, next) => {
  try {
    const { noteId } = req.params

    const { error } = await supabase.from('notes').delete().eq('id', noteId)

    if (error) throw error
    res.status(200).json({
      success: true,
      message: `Nota de ID ${noteId}, eliminada correctamente.`,
    })
  } catch (error) {
    next(error)
  }
}
