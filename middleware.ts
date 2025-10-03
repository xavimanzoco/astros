import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Rutas de API que no requieren autenticación
const publicApiRoutes = ['/api/auth/login', '/api/auth/logout', '/api/users']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Solo proteger rutas de API que requieren autenticación
  if (pathname.startsWith('/api/') && !publicApiRoutes.some(route => pathname.startsWith(route))) {
    const sessionToken = request.cookies.get('session')?.value
    
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      )
    }
  }
  
  return NextResponse.next()
}

// Configurar en qué rutas se ejecuta el middleware
export const config = {
  matcher: [
    '/api/:path*'
  ],
}