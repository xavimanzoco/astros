import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Aceite de Oliva Premium 5L",
    category: "Alimentos",
    price: 45.99,
    image: "/olive-oil-bottle.png",
    rating: 4.8,
    badge: "Más vendido",
  },
  {
    id: 2,
    name: "Detergente Industrial 20L",
    category: "Limpieza",
    price: 32.5,
    image: "/industrial-detergent.jpg",
    rating: 4.6,
    badge: "Oferta",
  },
  {
    id: 3,
    name: "Herramientas Set Profesional",
    category: "Ferretería",
    price: 89.99,
    image: "/professional-tool-set.jpg",
    rating: 4.9,
    badge: "Nuevo",
  },
  {
    id: 4,
    name: "Toallas de Algodón Pack x12",
    category: "Textiles",
    price: 28.75,
    image: "/cotton-towels.jpg",
    rating: 4.7,
    badge: null,
  },
]

export function FeaturedProducts() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Productos destacados</h2>
          <p className="text-lg text-muted-foreground">Los favoritos de nuestros clientes</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden transition-all hover:shadow-lg">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
                {product.badge && <Badge className="absolute left-3 top-3">{product.badge}</Badge>}
              </div>
              <CardContent className="p-4">
                <p className="mb-1 text-xs text-muted-foreground">{product.category}</p>
                <h3 className="mb-2 font-semibold text-balance">{product.name}</h3>
                <div className="mb-2 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{product.rating}</span>
                </div>
                <p className="text-2xl font-bold text-primary">${product.price}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full" size="sm">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Agregar al carrito
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline">
            Ver todos los productos
          </Button>
        </div>
      </div>
    </section>
  )
}
