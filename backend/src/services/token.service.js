import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import { ApiError } from '../utils/ApiError.js';

// Principio de Responsabilidad Única: Este servicio SOLO se encarga de los JWT.
class TokenService {
    generateToken(payload) {
        try {
            return jwt.sign(payload, config.jwt.secret, {
                expiresIn: config.jwt.expiration,
            });
        } catch (error) {
            // Loguear el error real para depuración interna
            console.error("Error al generar el token:", error);
            // Lanzar un error genérico para el cliente
            throw new ApiError(500, "No se pudo generar el token de autenticación.");
        }
    }

    verifyToken(token) {
        try {
            return jwt.verify(token, config.jwt.secret);
        } catch (error) {
            if (error instanceof jwt.TokenExpiredError) {
                throw new ApiError(401, "El token ha expirado.");
            }
            if (error instanceof jwt.JsonWebTokenError) {
                throw new ApiError(401, "Token inválido.");
            }
            // Loguear el error para depuración
            console.error("Error al verificar el token:", error);
            throw new ApiError(500, "Error interno al verificar el token.");
        }
    }
}
export const tokenService = new TokenService();