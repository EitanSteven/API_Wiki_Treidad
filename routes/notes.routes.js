// Router de Reinos
import { Auth } from '../middleware/auth.middleware.js'
import { Router } from 'express'
import {
  getNotes,
  getAsociatedNote,
  newNote,
  getNote,
  deleteNote,
  updateNote,
} from '../controllers/notes.controller.js'

const notesRouter = Router()

// Ruta GET para obtener todos los reinos
// Vamos a probar la database aqui y luego separamos la logica en un controller
notesRouter.get('/', getNotes)
notesRouter.get('/asociated/:note_slug', getAsociatedNote)
notesRouter.get('/note/:noteId', getNote)
notesRouter.post('/note', Auth, newNote)
notesRouter.put('/note/:noteId', Auth, updateNote)
notesRouter.delete('/note/:noteId', Auth, deleteNote)

export { notesRouter }
