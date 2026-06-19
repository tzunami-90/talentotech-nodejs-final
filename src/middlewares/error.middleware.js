export const errorHandler = (err, req, res, next) => {
  console.error(err);

  const status = err.statusCode || 500;
  const message = status === 500
    ? 'Error interno del servidor o falla al consultar servicios externos'
    : err.message;

  res.status(status).json({
    error: true,
    status,
    message
  });
};
