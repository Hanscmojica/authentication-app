document.addEventListener('DOMContentLoaded', () => {
    const API_BASE_URL = 'http://localhost:3000/api/v1';
    
    // Si ya hay un token, intentar ir al dashboard directamente
    if (localStorage.getItem('authToken')) {
        window.location.href = 'dashboard.html';
        return;
    }

    const form = document.getElementById('auth-form');
    const toggleBtn = document.getElementById('toggle-btn');
    const formTitle = document.getElementById('form-title');
    const submitBtn = document.getElementById('submit-btn');
    const messageArea = document.getElementById('message-area');

    let isLoginMode = true;

    toggleBtn.addEventListener('click', () => {
        isLoginMode = !isLoginMode;
        formTitle.textContent = isLoginMode ? 'Iniciar Sesión' : 'Crear Cuenta';
        submitBtn.textContent = isLoginMode ? 'Ingresar' : 'Registrar';
        toggleBtn.textContent = isLoginMode ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia Sesión';
        messageArea.textContent = '';
        form.reset();
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        messageArea.textContent = '';
        messageArea.className = 'message';

        const email = e.target.email.value;
        const password = e.target.password.value;
        const endpoint = isLoginMode ? '/auth/login' : '/auth/register';

        try {
            const response = await fetch(API_BASE_URL + endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (!result.success) {
                messageArea.textContent = result.message || 'Ocurrió un error.';
                messageArea.classList.add('error');
                return;
            }

            messageArea.textContent = result.message;
            messageArea.classList.add('success');

            if (isLoginMode) {
                localStorage.setItem('authToken', result.data.token);
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                // Cambiar a modo login después de un registro exitoso
                setTimeout(() => {
                    toggleBtn.click();
                }, 1500);
            }

        } catch (error) {
            messageArea.textContent = 'No se pudo conectar con el servidor.';
            messageArea.classList.add('error');
            console.error('Error:', error);
        }
    });
});