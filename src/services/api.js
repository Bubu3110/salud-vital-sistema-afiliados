// src/services/api.js
// Servicio de API para Salud Vital

const API_URL = 'https://medisoft.com.ar/salud-vital-backend/api';
// Helper para manejar respuestas
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'Error en la petición');
  }
  
  return data;
};

// ============================================
// AUTENTICACIÓN
// ============================================

export const authAPI = {
  // Iniciar sesión
  login: async (username, password) => {
    const response = await fetch(`${API_URL}/auth/login.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password })
    });
    return handleResponse(response);
  },

  // Registrar nuevo usuario
  register: async (userData) => {
    const response = await fetch(`${API_URL}/auth/register.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    return handleResponse(response);
  }
};

// ============================================
// AFILIADOS
// ============================================

export const afiliadosAPI = {
  // Obtener todos los afiliados
  getAll: async () => {
    const response = await fetch(`${API_URL}/afiliados/index.php`);
    return handleResponse(response);
  },

  // Crear nuevo afiliado
  create: async (afiliadoData) => {
    const response = await fetch(`${API_URL}/afiliados/index.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(afiliadoData)
    });
    return handleResponse(response);
  },

  // Actualizar afiliado
  update: async (afiliadoData) => {
    const response = await fetch(`${API_URL}/afiliados/index.php`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(afiliadoData)
    });
    return handleResponse(response);
  },

  // Eliminar afiliado
  delete: async (id) => {
    const response = await fetch(`${API_URL}/afiliados/index.php`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id })
    });
    return handleResponse(response);
  }
};

// ============================================
// PLANES
// ============================================

export const planesAPI = {
  // Obtener todos los planes
  getAll: async () => {
    const response = await fetch(`${API_URL}/planes/index.php`);
    return handleResponse(response);
  },

  // Crear nuevo plan
  create: async (planData) => {
    const response = await fetch(`${API_URL}/planes/index.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(planData)
    });
    return handleResponse(response);
  },

  // Actualizar plan
  update: async (planData) => {
    const response = await fetch(`${API_URL}/planes/index.php`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(planData)
    });
    return handleResponse(response);
  },

  // Eliminar plan
  delete: async (id) => {
    const response = await fetch(`${API_URL}/planes/index.php`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id })
    });
    return handleResponse(response);
  }
};

export default {
  auth: authAPI,
  afiliados: afiliadosAPI,
  planes: planesAPI
};
