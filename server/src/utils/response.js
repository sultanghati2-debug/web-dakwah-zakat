export const successResponse = (res, data, message = 'Berhasil', statusCode = 200) =>
  res.status(statusCode).json({ success: true, message, data });

export const errorResponse = (res, message = 'Terjadi kesalahan pada server', statusCode = 500, errors = null) => {
  const body = { success: false, message, data: null };
  if (errors) body.errors = errors;
  return res.status(statusCode).json(body);
};
