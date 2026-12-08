import { Router } from 'express'
import { Auth } from '../middleware/auth.middleware.js'
import { uploadSingleImage } from '../middleware/upload.middleware.js'
import { listImages, uploadImage } from '../controllers/images.controller.js'

const imagesRouter = Router()

imagesRouter.get('/', Auth, listImages)
imagesRouter.post('/', Auth, uploadSingleImage, uploadImage)

export { imagesRouter }
