import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';
import 'dotenv/config';

export const authentication = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError('Token no proporcionado', 401);
  }

  const [bearer, token] = authHeader.split(' ');

  if (bearer !== 'Bearer' || !token) {
    throw new AppError('Formato de token inválido', 401);
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new AppError('JWT_SECRET no está definido', 500);
    }

    const decoded = jwt.verify(token, secret);
    req.user = decoded;

    next();
  } catch (error) {
    throw new AppError('Token inválido o expirado', 403);
  }
};