import { Card, CardContent } from "@/components/ui/card"
import { Package, Utensils, Home, Wrench, Shirt, Laptop } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    name: "Alimentos y Bebidas",
    icon: Utensils,
    count: "1,200+ productos",
    href: "/categorias/alimentos",
  },
  {
    name: "Hogar y Limpieza",
    icon: Home,
    count: "850+ productos",
    href: "/categorias/hogar",
  },
  {
    name: "Ferretería",
    icon: Wrench,
    count: "950+ productos",
    href: "/categorias/ferreteria",
  },
  {
    name: "Textiles",
    icon: Shirt,
    count: "600+ productos",
    href: "/categorias/textiles",
  },
  {
    name: "Electrónica",
    icon: Laptop,
    count: "450+ productos",
    href: "/categorias/electronica",
  },
  {
    name: "Embalaje",
    icon: Package,
    count: "750+ productos",
    href: "/categorias/embalaje",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Explora nuestras categorías</h2>
          <p className="text-lg text-muted-foreground">Encuentra exactamente lo que necesitas para tu negocio</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.name} href={category.href}>
                <Card className="group transition-all hover:shadow-lg hover:border-primary/50">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.count}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
