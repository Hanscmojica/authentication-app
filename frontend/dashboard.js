document.addEventListener('DOMContentLoaded', () => {
    const API_BASE_URL = 'http://localhost:3000/api/v1';
    const token = localStorage.getItem('authToken');

    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    // --- Elementos del DOM ---
    const userEmailHeader = document.getElementById('user-email-header');
    const welcomeMessage = document.getElementById('welcome-message');
    const profileInfo = document.getElementById('profile-info');
    const activityFeed = document.getElementById('activity-feed');
    const logoutBtn = document.getElementById('logout-btn');

    // --- Función genérica para peticiones a la API ---
    const apiFetch = async (endpoint) => {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            // Token inválido o expirado
            localStorage.removeItem('authToken');
            window.location.href = 'index.html';
            throw new Error('Unauthorized');
        }

        if (!response.ok) {
            throw new Error('API request failed');
        }
        
        const result = await response.json();
        return result.data;
    };

    // --- Renderizado de datos ---
    const renderProfile = (user) => {
        userEmailHeader.textContent = user.email;
        welcomeMessage.textContent = `Bienvenido de nuevo, ${user.email.split('@')[0]}`;
        profileInfo.innerHTML = `
            <div class="profile-info-item">
                <strong>Email:</strong>
                <span>${user.email}</span>
            </div>
            <div class="profile-info-item">
                <strong>ID de Usuario:</strong>
                <span>${user.id}</span>
            </div>
        `;
    };

    const renderActivity = (activities) => {
        if (activities.length === 0) {
            activityFeed.innerHTML = '<p>No hay actividad reciente.</p>';
            return;
        }
        
        activityFeed.innerHTML = activities.map(item => `
            <div class="activity-item">
                <i class="ph-fill ph-star activity-icon"></i>
                <div class="activity-details">
                    <p>${item.action}</p>
                    <time>${new Date(item.timestamp).toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' })}</time>
                </div>
            </div>
        `).join('');
    };

    // --- Lógica Principal ---
    const initializeDashboard = async () => {
        try {
            // Hacemos las peticiones en paralelo para mejorar el rendimiento
            const [user, activities] = await Promise.all([
                apiFetch('/auth/profile'),
                apiFetch('/user/activity')
            ]);
            
            renderProfile(user);
            renderActivity(activities);

        } catch (error) {
            console.error('Error al inicializar el dashboard:', error);
            // Opcional: mostrar un mensaje de error en la UI
            document.body.innerHTML = '<p style="text-align:center;padding:2rem;">Hubo un error al cargar tus datos. Por favor, <a href="index.html">intenta iniciar sesión de nuevo</a>.</p>';
        }
    };

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('authToken');
        window.location.href = 'index.html';
    });

    initializeDashboard();
});