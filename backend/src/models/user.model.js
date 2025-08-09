import bcrypt from 'bcryptjs';

// Esta clase representa el modelo de datos y la lógica asociada a un usuario.
class User {
    constructor(id, email, password) {
        this.id = id;
        this.email = email;
        this.password = password; // Este será el hash
    }

    // Método para comparar contraseñas.
    // La lógica de negocio no debería saber cómo se comparan, solo llamar al método.
    async isPasswordCorrect(plainPassword) {
        return bcrypt.compare(plainPassword, this.password);
    }

    // Método estático para crear un nuevo usuario y hashear su contraseña.
    static async create(email, plainPassword) {
        const id = Date.now().toString(); // ID simple para el ejemplo
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(plainPassword, salt);
        return new User(id, email, hashedPassword);
    }
}

export { User };