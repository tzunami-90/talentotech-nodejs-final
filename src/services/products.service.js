import {
  getAllProductsModel,
  getProductByIdModel,
  createProductModel,
  updateProductModel,
  deleteProductModel
} from '../models/products.model.js';

import { AppError } from '../utils/AppError.js';

const validateProductData = (product, partial = false) => {
  const requiredFields = ['name', 'price', 'category', 'stock'];

  if (!partial) {
    const missingFields = requiredFields.filter((field) => product[field] === undefined || product[field] === null || product[field] === '');
    if (missingFields.length > 0) {
      throw new AppError(`Faltan campos obligatorios: ${missingFields.join(', ')}`, 400);
    }
  }

  if (product.price !== undefined && (typeof product.price !== 'number' || product.price < 0)) {
    throw new AppError('El precio debe ser un número mayor o igual a 0', 400);
  }

  if (product.stock !== undefined && (!Number.isInteger(product.stock) || product.stock < 0)) {
    throw new AppError('El stock debe ser un número entero mayor o igual a 0', 400);
  }
};

export const getAllProductsService = async () => {
  return getAllProductsModel();
};

export const getProductByIdService = async (id) => {
  const product = await getProductByIdModel(id);

  if (!product) {
    throw new AppError('Producto no encontrado', 404);
  }

  return product;
};

export const createProductService = async (product) => {
  validateProductData(product);
  return createProductModel(product);
};

export const updateProductService = async (id, product) => {
  const currentProduct = await getProductByIdModel(id);

  if (!currentProduct) {
    throw new AppError('Producto no encontrado', 404);
  }

  validateProductData(product, true);
  return updateProductModel(id, product);
};

export const deleteProductService = async (id) => {
  const currentProduct = await getProductByIdModel(id);

  if (!currentProduct) {
    throw new AppError('Producto no encontrado', 404);
  }

  await deleteProductModel(id);
  return { id, deleted: true };
};
