import { ClientLayout } from "@/components/client-layout"
import { ProductCarousel } from "@/components/product-carousel"
import { CategoryGrid } from "@/components/category-grid"
import { ProductGrid } from "@/components/product-grid"

export default function TiendaPage() {
  return (
    <ClientLayout>
      <div className="space-y-8">
        {/* Hero Carousel */}
        <ProductCarousel />

        {/* Categories */}
        <section className="px-4 lg:px-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">Categorías</h2>
          <CategoryGrid />
        </section>

        {/* Featured Products */}
        <section className="px-4 lg:px-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">Productos Destacados</h2>
          <ProductGrid />
        </section>
      </div>
    </ClientLayout>
  )
}
