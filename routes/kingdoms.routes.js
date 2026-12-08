// Router de Reinos

import { Router } from 'express'
import {
  getKingdoms,
  getKingdomCharacters,
} from '../controllers/kingdoms.controller.js'

const kingdomsRouter = Router()

// Ruta GET para obtener todos los reinos
// Vamos a probar la database aqui y luego separamos la logica en un controller
kingdomsRouter.get('/', getKingdoms)
kingdomsRouter.get('/:kingdom_slug/:recourse', getKingdomCharacters)

export { kingdomsRouter }
