import { Footer } from "@/components/footer"
import { ProductCatalog } from "@/components/product-catalog"

export default function ProductosPage() {
  return (
    <div className="min-h-screen">
      <main>
        <ProductCatalog />
      </main>
      <Footer />
    </div>
  )
}
