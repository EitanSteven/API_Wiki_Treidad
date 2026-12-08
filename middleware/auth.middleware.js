import { supabase } from '../database/supabase.js'
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/env.js'

export const Auth = async (req, res, next) => {
  try {
    // Validamos que llegue Auth y aislamos el token
    let Auth = req.headers.authorization

    if (!Auth || !Auth.startsWith('Bearer ')) {
      const error = new Error('Sin Autorización')
      error.statusCode = 401
      throw error
    }

    Auth = Auth.split(' ')[1]
    const Verify = jwt.verify(Auth, JWT_SECRET)

    const { data, error } = await supabase
      .from('users')
      .select('id')
      .eq('id', Verify.userId)
      .maybeSingle()

    if (error || !data) {
      const err = new Error('No Autorizado')
      err.statusCode = 401
      throw err
    }

    next()
  } catch (error) {
    next(error)
  }
}
