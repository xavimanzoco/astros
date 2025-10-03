import { Button } from "@/components/ui/button"
import { ArrowRight, Mail } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-16 text-center md:px-16 md:py-24">
          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="mb-4 text-balance text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
              ¿Listo para hacer tu pedido?
            </h2>
            <p className="mb-8 text-pretty text-lg text-primary-foreground/90 md:text-xl">
              Únete a más de 1,000 negocios que confían en nosotros para sus suministros
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto" asChild>
                <Link href="/productos">
                  Explorar catálogo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
                asChild
              >
                <Link href="/contacto">
                  <Mail className="mr-2 h-4 w-4" />
                  Contactar ventas
                </Link>
              </Button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/10" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary-foreground/10" />
        </div>
      </div>
    </section>
  )
}
