import { ApiError } from '../utils/ApiError.js';
import { tokenService } from '../services/token.service.js';

// Middleware para verificar el JWT y proteger rutas.
export const protect = (req, res, next) => {
    try {
        let token;
        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        }

        if (!token) {
            throw new ApiError(401, "No autorizado, no se encontró token.");
        }

        // El servicio de token se encarga de la lógica de verificación.
        const decodedPayload = tokenService.verifyToken(token);

        // Adjuntamos el payload del token (que contiene id, email, etc.)
        // al objeto `req` para que las siguientes funciones (controladores)
        // puedan acceder a él.
        req.user = decodedPayload;

        next();
    } catch (error) {
        // Pasamos el error al manejador de errores centralizado.
        next(error);
    }
};
