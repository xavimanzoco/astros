"use client"

import Link from "next/link"
import { Menu, Search, ShoppingCart, User, Facebook, Instagram, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { logout } from "@/lib/auth-client"

interface HeaderProps {
  isAuthenticated: boolean
  isLoading: boolean
}

export function Header({ isAuthenticated, isLoading }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLogoutLoading, setIsLogoutLoading] = useState(false)

  const handleLogout = async () => {
    setIsLogoutLoading(true)
    try {
      await logout()
      // La función logout ya maneja la redirección
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    } finally {
      setIsLogoutLoading(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary">
              <span className="text-lg font-bold text-primary-foreground">D</span>
            </div>
            <span className="text-xl font-bold">Distribuidora</span>
          </Link>

          {/* Desktop Navigation - Solo mostrar si está autenticado */}
          {isAuthenticated && (
            <nav className="hidden items-center gap-6 md:flex">
              <Link href="/productos" className="text-sm font-medium transition-colors hover:text-primary">
                Productos
              </Link>
              <Link href="/categorias" className="text-sm font-medium transition-colors hover:text-primary">
                Categorías
              </Link>
              <Link href="/ofertas" className="text-sm font-medium transition-colors hover:text-primary">
                Ofertas
              </Link>
              <Link href="/contacto" className="text-sm font-medium transition-colors hover:text-primary">
                Contacto
              </Link>
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Redes sociales - Solo mostrar si está autenticado */}
            {isAuthenticated && (
              <>
                <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hidden md:flex">
                  <Button variant="ghost" size="icon">
                    <Facebook className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hidden md:flex">
                  <Button variant="ghost" size="icon">
                    <Instagram className="h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="ghost" size="icon" className="hidden md:flex">
                  <Search className="h-5 w-5" />
                </Button>
              </>
            )}
            
            {/* Mostrar diferentes botones según autenticación */}
            {!isLoading && (
              isAuthenticated ? (
                <>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                      0
                    </span>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleLogout}
                    disabled={isLogoutLoading}
                    className="hidden md:flex items-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    {isLogoutLoading ? "Cerrando..." : "Salir"}
                  </Button>
                </>
              ) : (
                <Button variant="outline" size="sm" asChild className="hidden md:flex">
                  <Link href="/login">Iniciar Sesión</Link>
                </Button>
              )
            )}
            
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="flex flex-col gap-4 border-t py-4 md:hidden">
            {/* Solo mostrar navegación si está autenticado */}
            {isAuthenticated && (
              <>
                <Link href="/productos" className="text-sm font-medium transition-colors hover:text-primary">
                  Productos
                </Link>
                <Link href="/categorias" className="text-sm font-medium transition-colors hover:text-primary">
                  Categorías
                </Link>
                <Link href="/ofertas" className="text-sm font-medium transition-colors hover:text-primary">
                  Ofertas
                </Link>
                <Link href="/contacto" className="text-sm font-medium transition-colors hover:text-primary">
                  Contacto
                </Link>
              </>
            )}
            
            {/* Autenticación en móvil */}
            {!isLoading && (
              <div className="border-t pt-4">
                {isAuthenticated ? (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleLogout}
                    disabled={isLogoutLoading}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    {isLogoutLoading ? "Cerrando..." : "Cerrar Sesión"}
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <Link href="/login">Iniciar Sesión</Link>
                  </Button>
                )}
              </div>
            )}
            
            {/* Solo mostrar redes sociales si está autenticado */}
            {isAuthenticated && (
              <div className="flex gap-2 border-t pt-4">
                <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon">
                    <Facebook className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon">
                    <Instagram className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
