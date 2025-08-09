import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';

// El controlador es la capa más delgada posible. Su única responsabilidad es:
// 1. Extraer datos de la petición (req).
// 2. Llamar al servicio apropiado con esos datos.
// 3. Enviar la respuesta (o el error) al cliente (res).
// No contiene lógica de negocio.
class AuthController {
    constructor(authSvc) {
        // Inyección de Dependencias
        this.authService = authSvc;

        // Bindeamos 'this' para asegurar que apunte a la instancia de la clase
        // en las funciones de ruta de Express.
        this.register = this.register.bind(this);
        this.login = this.login.bind(this);
        this.getProfile = this.getProfile.bind(this);
    }

    // Usamos un wrapper para manejar errores async y evitar bloques try-catch repetitivos
    _asyncHandler(fn) {
        return (req, res, next) => {
            Promise.resolve(fn(req, res, next)).catch(next);
        };
    }
    
    async register(req, res) {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new ApiError(400, "El email y la contraseña son requeridos.");
        }

        const registeredUser = await this.authService.register(email, password);
        
        res.status(201).json(
            new ApiResponse(201, registeredUser, "Usuario registrado exitosamente.")
        );
    }

    async login(req, res) {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new ApiError(400, "El email y la contraseña son requeridos.");
        }

        const result = await this.authService.login(email, password);
        
        res.status(200).json(
            new ApiResponse(200, result, "Login exitoso.")
        );
    }

    async getProfile(req, res) {
        // El ID del usuario viene del middleware de autenticación, no del cliente.
        // Esto es más seguro.
        const userId = req.user.sub;
        const userProfile = this.authService.getProfile(userId);

        res.status(200).json(
            new ApiResponse(200, userProfile, "Perfil obtenido exitosamente.")
        );
    }
}

// Exportamos una instancia inyectando sus dependencias.
export const createAuthController = (authSvc) => {
    const controller = new AuthController(authSvc);
    // Devolvemos los métodos ya envueltos en el manejador de errores async
    return {
        register: controller._asyncHandler(controller.register),
        login: controller._asyncHandler(controller.login),
        getProfile: controller._asyncHandler(controller.getProfile),
    };
};

