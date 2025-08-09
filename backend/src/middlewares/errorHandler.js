import { ApiError } from '../utils/ApiError.js';

// Este es el manejador de errores centralizado.
// Express lo usará automáticamente si cualquier `next(error)` es llamado.
const errorHandler = (err, req, res, next) => {
    // Si el error es una instancia de nuestra clase ApiError, confiamos en él.
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors,
        });
    }

    // Si es otro tipo de error, es un error inesperado del servidor.
    // Logueamos el error completo para depuración.
    console.error(err);

    // Y enviamos una respuesta genérica para no exponer detalles de implementación.
    return res.status(500).json({
        success: false,
        message: "Error interno del servidor.",
    });
};

export { errorHandler };
