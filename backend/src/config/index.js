import dotenv from 'dotenv';
dotenv.config(); // Carga las variables del archivo .env

const config = {
    port: process.env.PORT || 3000,
    jwt: {
        secret: process.env.JWT_SECRET,
        expiration: process.env.JWT_EXPIRATION,
    },
    cors: {
        origin: process.env.CORS_ORIGIN || '*'
    }
};

// Validar que las variables esenciales estén definidas
if (!config.jwt.secret) {
    console.error("FATAL ERROR: JWT_SECRET no está definido.");
    process.exit(1);
}

export default config;