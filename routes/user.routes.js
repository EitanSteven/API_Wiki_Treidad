/* eslint-disable no-unused-vars */
import { Router } from 'express'

import { register, getUsers, login } from '../controllers/users.controller.js'
// import { Auth } from '../middleware/auth.middleware.js'
import { loginLimiter } from '../middleware/rateLimit.middleware.js'

const userRouter = Router()

userRouter.post('/', register)
userRouter.post('/login', loginLimiter, login)

// Ruta de utilidad de desarrollo, bloquear en producción.
// userRouter.get('/', getUsers)

export { userRouter }
