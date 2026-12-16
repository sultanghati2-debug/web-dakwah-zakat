import { validationResult } from 'express-validator';
import { errorResponse } from '../utils/response.js';

export const validateRequest = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((err) => ({
    field: err.path || err.param,
    message: err.msg,
  }));

  return errorResponse(res, 'Validasi input gagal', 400, errors);
};
