import { Card, CardContent } from "@/components/ui/card"
import { Truck, Shield, Clock, HeadphonesIcon } from "lucide-react"

const benefits = [
  {
    icon: Truck,
    title: "Envío rápido",
    description: "Entregas en 24-48 horas en toda la región",
  },
  {
    icon: Shield,
    title: "Garantía de calidad",
    description: "Productos certificados y de las mejores marcas",
  },
  {
    icon: Clock,
    title: "Disponibilidad 24/7",
    description: "Realiza tus pedidos en cualquier momento",
  },
  {
    icon: HeadphonesIcon,
    title: "Atención personalizada",
    description: "Equipo dedicado para resolver tus dudas",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">¿Por qué elegirnos?</h2>
          <p className="text-lg text-muted-foreground">Comprometidos con la excelencia en cada pedido</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <Card key={benefit.title} className="border-none bg-card/50 text-center">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 font-semibold text-lg">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
