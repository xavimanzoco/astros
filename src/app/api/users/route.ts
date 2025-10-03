import { NextRequest, NextResponse } from 'next/server'
import { createUser, findUserByEmail } from '@/lib/users'

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, role = 'user' } = await request.json()

    // Validar datos requeridos
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Email, contraseña y nombre son requeridos' },
        { status: 400 }
      )
    }

    // Verificar que el email no exista
    const existingUser = findUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { error: 'Ya existe un usuario con este email' },
        { status: 409 }
      )
    }

    // Crear el nuevo usuario
    const newUser = createUser(email, password, name, role)

    if (newUser) {
      // Devolver el usuario sin la contraseña
      const { password: _, ...userWithoutPassword } = newUser
      return NextResponse.json({ 
        success: true, 
        user: userWithoutPassword 
      })
    } else {
      return NextResponse.json(
        { error: 'Error al crear el usuario' },
        { status: 500 }
      )
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// Endpoint para obtener todos los usuarios (solo para admins)
export async function GET() {
  try {
    // Aquí podrías agregar verificación de permisos de admin
    const { getAllUsers } = await import('@/lib/users')
    const users = getAllUsers()
    
    return NextResponse.json({ users })
  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}