import { supabase } from '../database/supabase.js'

// ---> deprecated <---
// Get character by ID
// http://localhost:5500/api/v1/character/:noteId
// ---> deprecated <---

export const getCharacterById = async (req, res) => {
  const { noteId } = req.params
  try {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('id', noteId)

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// Get all characters
// http://localhost:5500/api/v1/characters

export const getCharacters = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('notes')
      .select('id, slug, title, resumen, categoria, cover_image')
      .ilike('categoria', '%personaje%')

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}
