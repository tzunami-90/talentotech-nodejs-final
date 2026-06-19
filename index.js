import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';

import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';
import { errorHandler } from './src/middlewares/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API REST de productos funcionando correctamente',
    endpoints: {
      auth: 'POST /auth/login',
      products: '/api/products'
    }
  });
});

app.use('/auth', authRouter);
app.use('/api', productsRouter);

app.use((req, res) => {
  res.status(404).json({
    error: true,
    status: 404,
    message: 'Ruta no encontrada'
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});

export default app;
