import { getCharacters } from '../controllers/characters.controller.js'
import { getNote } from '../controllers/notes.controller.js'
import { Router } from 'express'

const charactersRouter = Router()

charactersRouter.get('/:noteId', getNote)
charactersRouter.get('/', getCharacters)

export { charactersRouter }
