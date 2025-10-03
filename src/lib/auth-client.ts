'use client'

// Funciones del lado del cliente para manejar autenticación

// Función para hacer login (llamar desde el componente de login)
export async function login(email: string, password: string) {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (response.ok) {
      // El token se establece automáticamente en las cookies del servidor
      return { success: true, user: data.user }
    } else {
      return { success: false, error: data.error || 'Error de login' }
    }
  } catch (error) {
    return { success: false, error: 'Error de conexión' }
  }
}

// Función para hacer logout
export async function logout() {
  try {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
    })

    if (response.ok) {
      // Redirigir al login después del logout
      window.location.href = '/login'
      return { success: true }
    } else {
      return { success: false, error: 'Error al cerrar sesión' }
    }
  } catch (error) {
    return { success: false, error: 'Error de conexión' }
  }
}

// Hook personalizado para verificar autenticación del lado del cliente
export function useAuth() {
  // Esta es una implementación básica
  // En una aplicación real, podrías usar un contexto de React o una librería de estado
  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me')
      return response.ok
    } catch {
      return false
    }
  }

  return { checkAuth }
}