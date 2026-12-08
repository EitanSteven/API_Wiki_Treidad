import { Router } from 'express'
import { getMagic } from '../controllers/magic.controller.js'
import { getNote } from '../controllers/notes.controller.js'

const magicRouter = Router()

magicRouter.get('/', getMagic)
magicRouter.get('/:noteId', getNote)

export { magicRouter }
