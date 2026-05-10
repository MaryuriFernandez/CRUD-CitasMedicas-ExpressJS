const AppError = require('../utils/AppError');

function errorMiddleware(error, _request, response, _next) {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      message: error.message,
      details: error.details,
    });
  }

  console.error(error);

  return response.status(500).json({
    message: 'Ocurrio un error inesperado en el servidor.',
  });
}

module.exports = errorMiddleware;
