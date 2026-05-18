export const sendSuccess = (res, { status = 200, message = 'Operacion exitosa.', data = null, meta = null }) => {
  return res.status(status).json({
    success: true,
    message,
    data,
    meta
  });
};
