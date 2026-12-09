/* eslint-disable camelcase */
import { supabase } from '../database/supabase.js'

// get all kingdoms

export const getKingdoms = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('notes')
      .select('id, slug, title, categoria, resumen, cover_image')
      .eq('categoria', 'reino')

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

const RECOURSE_ALIASES = {
  personajes: 'personaje',
  characters: 'personaje',
  objetos: 'objeto',
  fragmentos: 'fragmento',
  lugares: 'lugar',
  escenas: 'escena',
  reinos: 'reino',
}

// http://localhost:5500/api/v1/kingdoms/:kingdom_slug/:recourse
export const getKingdomCharacters = async (req, res, next) => {
  try {
    const { kingdom_slug, recourse } = req.params
    const normalizedRecourse =
      RECOURSE_ALIASES[recourse.trim().toLowerCase()] ?? recourse.trim()

    // Queremos buscar todas las notas que incluyan en su categoria el
    // slug del reino y la categoria enviada en "recourse".
    // Por ejemplo, una nota con categoria: leim-personaje.
    // leim es el slug recibido, por ende, aparecerá en la categoria de otras
    // notas.
    const { data, error } = await supabase
      .from('notes')
      .select('id, slug, title, categoria, resumen, cover_image')
      .ilike('categoria', `%${kingdom_slug}%`)
      .ilike('categoria', `%${normalizedRecourse}%`)

    if (error) throw error

    res.status(200).json({ success: true, data })
  } catch (error) {
    next(error)
  }
}
