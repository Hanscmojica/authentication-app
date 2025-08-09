// Este servicio simula la obtención de datos relacionados con un usuario.
class UserService {
    // En un proyecto real, esto consultaría la base de datos
    // para obtener logs de actividad, posts, etc.
    getActivity(userId) {
        // Simulamos datos de actividad para cualquier usuario
        return [
            { id: 1, timestamp: new Date(Date.now() - 2 * 60 * 1000), action: "Se actualizó la foto de perfil." },
            { id: 2, timestamp: new Date(Date.now() - 15 * 60 * 1000), action: "Creó una nueva nota: 'Reunión de proyecto'." },
            { id: 3, timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), action: "Completó la tarea: 'Diseñar el login'." },
            { id: 4, timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), action: "Se registró en el sistema." },
        ];
    }
}

export const userService = new UserService();