import express from 'express';
import cors from 'cors';
import config from './src/config/index.js';
import { errorHandler } from './src/middlewares/errorHandler.js';
import v1Routes from './src/api/v1/index.js';
import { ApiError } from './src/utils/ApiError.js';

const app = express();

// Middlewares globales
app.use(cors({
    origin: config.cors.origin, // Permite peticiones solo desde el frontend
}));
app.use(express.json({ limit: '16kb' })); // Parsea JSON y limita el tamaño
app.use(express.urlencoded({ extended: true, limit: '16kb' })); // Parsea form data

// Rutas de la API
app.use('/api/v1', v1Routes);

// Middleware para manejar rutas no encontradas
app.use((req, res, next) => {
    next(new ApiError(404, 'Ruta no encontrada'));
});

// Middleware de manejo de errores (debe ser el último)
app.use(errorHandler);

export default app;
