import { cookies } from 'next/headers'
import { findUserByEmail, getUsers } from './users'

// Función para verificar si hay una sesión activa
export async function getSession() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('session')
  return sessionToken?.value || null
}

// Función para verificar si el usuario está autenticado
export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession()
  return !!session
}

// Función para establecer una sesión (usar después del login exitoso)
export async function setSession(token: string, maxAge: number = 60 * 60 * 24 * 7) { // 7 días por defecto
  const cookieStore = await cookies()
  cookieStore.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: maxAge,
    path: '/'
  })
}

// Función para cerrar sesión
export async function clearSession() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
  cookieStore.delete('user_id')
}

// Función para obtener información del usuario desde el token
export async function getUserFromSession() {
  const session = await getSession()
  if (!session) return null
  
  const cookieStore = await cookies()
  const userId = cookieStore.get('user_id')?.value
  
  if (!userId) return null
  
  try {
    const users = getUsers()
    const user = users.find(u => u.id === userId)
    
    if (user) {
      // Devolver usuario sin la contraseña
      const { password, ...userWithoutPassword } = user
      return userWithoutPassword
    }
    
    return null
  } catch (error) {
    return null
  }
}