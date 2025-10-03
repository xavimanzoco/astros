"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ShoppingCart, Star, Search, SlidersHorizontal } from "lucide-react"

const allProducts = [
  {
    id: 1,
    name: "Aceite de Oliva Premium 5L",
    category: "Alimentos",
    price: 45.99,
    image: "/6910072430275.jpg",
    rating: 4.8,
    badge: "Más vendido",
    stock: 150,
  },
  {
    id: 2,
    name: "Detergente Industrial 20L",
    category: "Limpieza",
    price: 32.5,
    image: "/6959856026242.jpg",
    rating: 4.6,
    badge: "Oferta",
    stock: 200,
  },
  {
    id: 3,
    name: "Herramientas Set Profesional",
    category: "Ferretería",
    price: 89.99,
    image: "/7798347089569.jpg",
    rating: 4.9,
    badge: "Nuevo",
    stock: 75,
  },
  {
    id: 4,
    name: "Toallas de Algodón Pack x12",
    category: "Textiles",
    price: 28.75,
    image: "/K16A-181.jpg",
    rating: 4.7,
    badge: null,
    stock: 300,
  },
  {
    id: 5,
    name: "Arroz Integral 25kg",
    category: "Alimentos",
    price: 38.99,
    image: "/rice-bag.png",
    rating: 4.5,
    badge: null,
    stock: 180,
  },
  {
    id: 6,
    name: "Desinfectante Multiuso 10L",
    category: "Limpieza",
    price: 24.99,
    image: "/disinfectant-bottle.png",
    rating: 4.4,
    badge: "Oferta",
    stock: 220,
  },
  {
    id: 7,
    name: "Taladro Eléctrico Profesional",
    category: "Ferretería",
    price: 125.0,
    image: "/electric-drill.jpg",
    rating: 4.8,
    badge: "Más vendido",
    stock: 45,
  },
  {
    id: 8,
    name: "Sábanas Queen Size Pack x3",
    category: "Textiles",
    price: 42.5,
    image: "/cozy-bed-sheets.png",
    rating: 4.6,
    badge: null,
    stock: 120,
  },
  {
    id: 9,
    name: "Harina de Trigo 50kg",
    category: "Alimentos",
    price: 52.0,
    image: "/flour-bag.png",
    rating: 4.7,
    badge: null,
    stock: 95,
  },
  {
    id: 10,
    name: "Jabón Líquido Industrial 15L",
    category: "Limpieza",
    price: 28.99,
    image: "/liquid-soap.jpg",
    rating: 4.5,
    badge: null,
    stock: 160,
  },
  {
    id: 11,
    name: "Martillo de Acero Forjado",
    category: "Ferretería",
    price: 18.5,
    image: "/steel-hammer.jpg",
    rating: 4.9,
    badge: "Nuevo",
    stock: 200,
  },
  {
    id: 12,
    name: "Cortinas Blackout 2.5m",
    category: "Textiles",
    price: 35.99,
    image: "/blackout-curtains.png",
    rating: 4.6,
    badge: null,
    stock: 85,
  },
]

const categories = ["Todos", "Alimentos", "Limpieza", "Ferretería", "Textiles"]

export function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory = selectedCategory === "Todos" || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="bg-background py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-8 md:mb-12">
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl text-balance">Catálogo de productos</h1>
          <p className="text-lg text-muted-foreground">Explora nuestra amplia selección de productos para tu negocio</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="md:hidden">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filtros
          </Button>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 ${showFilters ? "block" : "hidden"} lg:block`}>
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 font-semibold">Categorías</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full rounded-lg px-4 py-2 text-left text-sm transition-colors ${
                        selectedCategory === category ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t">
                  <h3 className="mb-4 font-semibold">Precio</h3>
                  <div className="space-y-2">
                    <button className="w-full rounded-lg px-4 py-2 text-left text-sm hover:bg-muted">
                      Menos de $30
                    </button>
                    <button className="w-full rounded-lg px-4 py-2 text-left text-sm hover:bg-muted">$30 - $60</button>
                    <button className="w-full rounded-lg px-4 py-2 text-left text-sm hover:bg-muted">$60 - $100</button>
                    <button className="w-full rounded-lg px-4 py-2 text-left text-sm hover:bg-muted">
                      Más de $100
                    </button>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <h3 className="mb-4 font-semibold">Disponibilidad</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="rounded" />
                      En stock
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="rounded" />
                      Ofertas
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="rounded" />
                      Nuevos
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{filteredProducts.length} productos encontrados</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="group overflow-hidden transition-all hover:shadow-lg">
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="h-full w-full object-contain transition-transform group-hover:scale-105"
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
                    <div className="flex items-baseline justify-between">
                      <p className="text-2xl font-bold text-primary">${product.price}</p>
                      <p className="text-xs text-muted-foreground">{product.stock} en stock</p>
                    </div>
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

            {filteredProducts.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-lg text-muted-foreground">
                  No se encontraron productos que coincidan con tu búsqueda
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
