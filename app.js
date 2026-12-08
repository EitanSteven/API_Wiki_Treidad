import express from 'express'
import helmet from 'helmet'
import { PORT } from './config/env.js'

import { corsConfig } from './middleware/cors.js'
import errorMiddleware from './middleware/error.middleware.js'
import { apiLimiter } from './middleware/rateLimit.middleware.js'
import cookieParser from 'cookie-parser'

// Routers
import { kingdomsRouter } from './routes/kingdoms.routes.js'
import { notesRouter } from './routes/notes.routes.js'
import { charactersRouter } from './routes/characters.routes.js'
import { magicRouter } from './routes/magic.routes.js'
import { userRouter } from './routes/user.routes.js'
import { imagesRouter } from './routes/images.routes.js'

const app = express()

// Middlewares
app.set('trust proxy', 1) // Para render
app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(corsConfig)
app.use(apiLimiter)

// Configuramos rutas

app.use('/api/v1/notes', notesRouter)
app.use('/api/v1/kingdoms', kingdomsRouter)
app.use('/api/v1/characters', charactersRouter)
app.use('/api/v1/magic', magicRouter)
app.use('/api/v1/users', userRouter)
app.use('/api/v1/images', imagesRouter)

app.use(errorMiddleware)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

export default app
