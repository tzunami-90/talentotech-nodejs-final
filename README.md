# Proyecto Final - API REST de Productos - Talento tech - Solodujin Alejandro

API REST de productos desarrollada con Node.js, Express, Firebase Firestore y JWT.
Realizado por Alejandro Solodujin.

## Funcionalidades

- Login con JWT.
- Rutas protegidas con middleware de autenticación.
- CRUD de productos.
- Arquitectura por capas: rutas, controladores, servicios, modelos, middlewares y configuración.
- Conexión a Firestore.
- Manejo de errores 400, 401, 403, 404 y 500.
- Configuración para despliegue en Vercel.

## Instalación

```bash
npm install
```

## Configuración

```env
PORT=3000

FIREBASE_API_KEY=**************************
FIREBASE_AUTH_DOMAIN=talentotech-nodejs-final.firebaseapp.com
FIREBASE_PROJECT_ID=talentotech-nodejs-final
FIREBASE_STORAGE_BUCKET=talentotech-nodejs-final.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=438457069967
FIREBASE_APP_ID=1:****************************

JWT_SECRET=talentotech_nodejs_final_secret_2026
JWT_EXPIRES_IN=1h

AUTH_EMAIL=admin@asolodujin.com
AUTH_PASSWORD=123456
```

## Ejecutar

```bash
npm run start
```

## Colección Firestore

Se creó coleccion en Firebase con la siguiente estructura:

```json
{
  "name": "Notebook Lenovo",
  "description": "Notebook para oficina",
  "price": 850000,
  "category": "Tecnología",
  "stock": 10,
  "active": true
}
```

## Endpoints

### Auth

#### POST `/auth/login`

Body:

```json
{
  "email": "admin@asolodujin.com",
  "password": "123456"
}
```

Respuesta: devuelve un Bearer Token.

### Products

Todas las rutas de productos requieren header:

```http
Authorization: Bearer <token>
```

#### GET `/api/products`
Devuelve todos los productos.

#### GET `/api/products/:id`
Devuelve un producto por ID.

#### POST `/api/products/create`
Crea un producto.

Body:

```json
{
  "name": "Mouse Logitech",
  "description": "Mouse inalámbrico",
  "price": 25000,
  "category": "Accesorios",
  "stock": 15,
  "active": true
}
```

#### PUT `/api/products/:id`
Actualiza un producto.

#### DELETE `/api/products/:id`
Elimina un producto.

## Estructura

```text
proyecto-final-node-api/
├── index.js
├── package.json
├── vercel.json
├── .env.example
└── src/
    ├── config/
    │   └── firebase.config.js
    ├── controllers/
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── middlewares/
    │   ├── auth.middleware.js
    │   └── error.middleware.js
    ├── models/
    │   └── products.model.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    ├── services/
    │   ├── auth.service.js
    │   └── products.service.js
    └── utils/
        ├── AppError.js
        └── token-generator.js
```

## Prueba rápida en Postman o Thunder Client

1. Ejecutar `npm run start`.
2. Enviar `POST http://localhost:3000/auth/login` con email y password.
3. Copiar el token recibido.
4. Consultar `GET http://localhost:3000/api/products` agregando el header `Authorization: Bearer <token>`.

## Despliegue en Vercel

El proyecto incluye `vercel.json`. Antes de desplegar, configurar las variables de entorno en Vercel.
