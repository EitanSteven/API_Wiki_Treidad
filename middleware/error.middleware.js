const errorMiddleware = (err, req, res, next) => {
  try {
    console.log('Entrando al middleware de Error')
    // Creamos la variable error, que tendrá toda la info capturada por la función
    const error = { ...err }
    error.message = err.message // Asignamos el mensaje del error
    console.error(error)

    let statusCode = Number(error.statusCode) || err.status || 500
    let message = error.message || 'Server Error'

    if (err.name === 'MulterError') {
      if (err.code === 'LIMIT_FILE_SIZE') {
        statusCode = 413
        message = 'La imagen supera el tamaño máximo permitido (5 MB).'
      } else {
        statusCode = 400
      }
    }

    // Respuesta con el error capturado o un error genérico del servidor
    res.status(statusCode).json({
      success: false,
      error: message,
    })
  } catch (error) {
    next(error)
  }
}

export default errorMiddleware
