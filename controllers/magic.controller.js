import { supabase } from '../database/supabase.js'

// Get all magic

export const getMagic = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('notes')
      .select('id, slug, title, categoria')
      .ilike('categoria', '%magia%')

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

// --- > Deprecated < ---
// Get magic by ID
// http://localhost:5500/api/v1/magic/:noteId
// --- > Deprecated < ---

export const getMagicByID = async (req, res) => {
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
