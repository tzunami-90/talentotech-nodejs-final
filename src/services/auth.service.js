import { generateToken } from '../utils/token-generator.js';
import { AppError } from '../utils/AppError.js';

const demoUser = {
  id: '1',
  email: process.env.AUTH_EMAIL,
  password: process.env.AUTH_PASSWORD,
  role: 'admin'
};

export const loginService = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError('Email y password son obligatorios', 400);
  }

  const isValidUser = email === demoUser.email && password === demoUser.password;

  if (!isValidUser) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const token = generateToken(demoUser);

  return {
    tokenType: 'Bearer',
    token,
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    user: {
      id: demoUser.id,
      email: demoUser.email,
      role: demoUser.role
    }
  };
};