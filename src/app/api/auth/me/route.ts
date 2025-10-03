import { NextRequest, NextResponse } from 'next/server'
import { getUserFromSession } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    
    if (user) {
      return NextResponse.json({ user })
    } else {
      return NextResponse.json(
        { error: 'No autenticado' },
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