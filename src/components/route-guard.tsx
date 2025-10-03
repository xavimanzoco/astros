'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/lib/auth-client'

interface RouteGuardProps {
  children: React.ReactNode
}

// Rutas que NO requieren autenticación
const publicRoutes = ['/login', '/register']

export function RouteGuard({ children }: RouteGuardProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const { checkAuth } = useAuth()

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const isAuth = await checkAuth()
        setIsAuthenticated(isAuth)
        
        // Si no está autenticado y no está en una ruta pública, redirigir al login
        if (!isAuth && !publicRoutes.includes(pathname)) {
          const loginUrl = pathname === '/' ? '/login' : `/login?callbackUrl=${encodeURIComponent(pathname)}`
          router.push(loginUrl)
          return
        }
        
        // Si está autenticado y está en login, redirigir al home
        if (isAuth && pathname === '/login') {
          const urlParams = new URLSearchParams(window.location.search)
          const callbackUrl = urlParams.get('callbackUrl') || '/'
          router.push(callbackUrl)
          return
        }
        
      } catch (error) {
        console.error('Error checking auth:', error)
        // En caso de error, redirigir al login si no está en una ruta pública
        if (!publicRoutes.includes(pathname)) {
          router.push('/login')
          return
        }
      } finally {
        setIsLoading(false)
      }
    }

    checkAuthentication()
  }, [pathname, router, checkAuth])

  // Mostrar loading mientras verificamos la autenticación
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Si no está autenticado y está en una ruta protegida, no renderizar nada 
  // (ya se está redirigiendo)
  if (!isAuthenticated && !publicRoutes.includes(pathname)) {
    return null
  }

  return <>{children}</>
}