import app from './app.js';
import config from './src/config/index.js';

app.listen(config.port, () => {
    console.log(`Servidor corriendo en el puerto ${config.port}`);
    console.log(`URL base de la API: http://localhost:${config.port}/api/v1`);
});