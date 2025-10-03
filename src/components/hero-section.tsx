import { Button } from "@/components/ui/button"
import { ArrowRight, Package } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm">
            <Package className="h-4 w-4 text-primary" />
            <span className="font-medium">Más de 5,000 productos disponibles</span>
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Tu proveedor de confianza para todo tu negocio
          </h1>

          <p className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl">
            Encuentra los mejores productos al mejor precio. Entrega rápida, atención personalizada y la calidad que tu
            negocio necesita.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/productos">
                Ver catálogo completo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent" asChild>
              <Link href="/contacto">Solicitar cotización</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
    </section>
  )
}
