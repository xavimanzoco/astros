import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary">
                <span className="text-lg font-bold text-primary-foreground">D</span>
              </div>
              <span className="text-xl font-bold">Distribuidora</span>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              Tu socio confiable en suministros para negocios desde 2010.
            </p>
            <div className="flex gap-3">
              <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold">Enlaces rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/productos" className="text-muted-foreground transition-colors hover:text-primary">
                  Productos
                </Link>
              </li>
              <li>
                <Link href="/categorias" className="text-muted-foreground transition-colors hover:text-primary">
                  Categorías
                </Link>
              </li>
              <li>
                <Link href="/ofertas" className="text-muted-foreground transition-colors hover:text-primary">
                  Ofertas
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros" className="text-muted-foreground transition-colors hover:text-primary">
                  Sobre nosotros
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 font-semibold">Atención al cliente</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/ayuda" className="text-muted-foreground transition-colors hover:text-primary">
                  Centro de ayuda
                </Link>
              </li>
              <li>
                <Link href="/envios" className="text-muted-foreground transition-colors hover:text-primary">
                  Información de envíos
                </Link>
              </li>
              <li>
                <Link href="/devoluciones" className="text-muted-foreground transition-colors hover:text-primary">
                  Devoluciones
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="text-muted-foreground transition-colors hover:text-primary">
                  Términos y condiciones
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Av. Principal 123, Ciudad, País</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">+1 234 567 890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">ventas@distribuidora.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Distribuidora. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
