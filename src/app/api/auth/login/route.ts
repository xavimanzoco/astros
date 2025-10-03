import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { validateCredentials } from '@/lib/users'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validar las credenciales contra la base de datos de usuarios
    const user = validateCredentials(email, password)

    if (user) {
      // Crear un token de sesión (en producción, usa JWT o similar)
      const sessionToken = `session_${user.id}_${Date.now()}_${Math.random()}`
      
      // Establecer la cookie de sesión
      const cookieStore = await cookies()
      cookieStore.set('session', sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 días
        path: '/'
      })

      // También guardar información del usuario en la sesión
      cookieStore.set('user_id', user.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
        path: '/'
      })

      return NextResponse.json({ 
        success: true, 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name,
          role: user.role
        } 
      })
    } else {
      return NextResponse.json(
        { error: 'Credenciales inválidas' },
        { status: 401 }
      )
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}