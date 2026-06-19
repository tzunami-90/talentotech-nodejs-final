import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService
} from '../services/products.service.js';

export const getAllProducts = async (req, res, next) => {
  try {
    const products = await getAllProductsService();
    res.status(200).json({
      error: false,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await getProductByIdService(req.params.id);
    res.status(200).json({
      error: false,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const createdProduct = await createProductService(req.body);
    res.status(201).json({
      error: false,
      message: 'Producto creado correctamente',
      data: createdProduct
    });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const updatedProduct = await updateProductService(req.params.id, req.body);
    res.status(200).json({
      error: false,
      message: 'Producto actualizado correctamente',
      data: updatedProduct
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const result = await deleteProductService(req.params.id);
    res.status(200).json({
      error: false,
      message: 'Producto eliminado correctamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};
