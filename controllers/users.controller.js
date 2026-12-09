import { supabase } from '../database/supabase.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/env.js'

export const getUsers = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('username, email')

    if (error) throw error

    res.status(200).json({ succes: true, data })
  } catch (error) {
    next(error)
  }
}

export const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body

    // Verificamos que no exista ya un usuario con ese email
    const { data: userExist, error: checkError } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .maybeSingle()

    if (checkError) throw checkError

    if (userExist) {
      const error = new Error('El usuario ya existe.')
      error.statusCode = 409
      throw error
    }

    // Encriptamos la contraseña
    const salt = await bcrypt.genSalt(10)
    const hashedPass = await bcrypt.hash(password, salt)

    // Registramos el Usuario
    const { data, error } = await supabase
      .from('users')
      .insert({ username, email, password: hashedPass })
      .select()
      .single()

    if (error) throw error

    // Creamos un token para el nuevo usuario
    const token = jwt.sign({ userId: data.id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    })

    // Devolvemos el el usuario con el token y sin el password
    const { password: _omit, ...userWithoutPassword } = data

    res.status(201).json({
      success: true,
      message: 'Usuario creado correctamente.',
      data: {
        token,
        user: userWithoutPassword,
      },
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      const error = new Error('Email y contraseña requeridos')
      error.statusCode = 400
      throw error
    }

    // Verificamos que haya un usuario con ese email
    const { data: userDatabase, error: searchError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle()

    if (searchError) throw searchError

    // Verificamos que el usuario exista y que las contraseñas sean iguales
    const isPasswordValid = userDatabase
      ? await bcrypt.compare(password, userDatabase.password)
      : false

    if (!isPasswordValid) {
      const error = new Error('Email o contraseña invalidos')
      error.statusCode = 401
      throw error
    }

    // Como el usuario es valido, tenemos que generar un nuevo Token para el
    const token = jwt.sign({ userId: userDatabase.id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    })

    const { password: _omit, ...user } = userDatabase

    res.status(200).json({
      success: true,
      message: 'Usuario logeado correctamente',
      data: {
        token,
        user,
      },
    })
  } catch (error) {
    next(error)
  }
}
