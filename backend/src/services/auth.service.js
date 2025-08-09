import users from '../data/users.db.js';
import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { tokenService } from './token.service.js';

// Principio de Responsabilidad Única: Este servicio maneja la lógica de negocio de la autenticación.
// No sabe nada sobre Express, req o res. Solo recibe datos y devuelve resultados o errores.
class AuthService {
    constructor(tokenSvc) {
        // Inyección de Dependencias: Recibimos el servicio de token en lugar de crearlo.
        // Esto facilita las pruebas (podemos pasar un 'mock') y sigue el principio de Inversión de Dependencias.
        this.tokenService = tokenSvc;
    }

    async register(email, password) {
        // 1. Validar si el usuario ya existe
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            throw new ApiError(409, "El correo electrónico ya está registrado."); // 409 Conflict
        }

        // 2. Crear el nuevo usuario (el modelo se encarga del hash)
        const newUser = await User.create(email, password);
        users.push(newUser); // Guardar en nuestra "DB"

        // 3. Devolver el usuario creado (sin la contraseña)
        const { password: _, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }

    async login(email, password) {
        // 1. Encontrar al usuario por su email
        const user = users.find(u => u.email === email);
        if (!user) {
            throw new ApiError(401, "Credenciales inválidas."); // 401 Unauthorized
        }

        // 2. Verificar la contraseña (usando el método del modelo)
        const isMatch = await user.isPasswordCorrect(password);
        if (!isMatch) {
            throw new ApiError(401, "Credenciales inválidas.");
        }

        // 3. Generar el token JWT
        const tokenPayload = {
            sub: user.id, // 'subject', el ID del usuario es una buena práctica
            email: user.email,
        };
        const token = this.tokenService.generateToken(tokenPayload);

        // 4. Devolver el token y los datos del usuario
        const { password: _, ...userWithoutPassword } = user;
        return {
            user: userWithoutPassword,
            token: token,
        };
    }

    getProfile(userId) {
        const user = users.find(u => u.id === userId);
         if (!user) {
            throw new ApiError(404, "Usuario no encontrado.");
        }
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
}

// Exportamos una instancia inyectando sus dependencias.
export const authService = new AuthService(tokenService);
