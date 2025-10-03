'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Header } from '@/components/header'

interface ConditionalNavbarProps {
  children: React.ReactNode
}

export function ConditionalNavbar({ children }: ConditionalNavbarProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me')
        setIsAuthenticated(response.ok)
      } catch {
        setIsAuthenticated(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [pathname]) // Re-verificar cuando cambie la ruta

  return (
    <>
      <Header isAuthenticated={isAuthenticated} isLoading={isLoading} />
      {children}
    </>
  )
}