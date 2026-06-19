import { Router } from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/products.controller.js';
import { authentication } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/products', authentication, getAllProducts);
router.get('/products/:id', authentication, getProductById);
router.post('/products/create', authentication, createProduct);
router.put('/products/:id', authentication, updateProduct);
router.delete('/products/:id', authentication, deleteProduct);

export default router;
