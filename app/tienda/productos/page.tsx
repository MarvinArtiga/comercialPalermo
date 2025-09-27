import { ClientLayout } from "@/components/client-layout"
import { ProductGrid } from "@/components/product-grid"

export default function ProductosPage() {
  return (
    <ClientLayout>
      <div className="container mx-auto px-4 lg:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Todos los Productos</h1>
          <p className="text-muted-foreground">
            Descubre nuestra amplia selección de muebles y decoración para tu hogar
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-4">
          <select className="px-4 py-2 border border-border rounded-lg bg-background">
            <option>Todas las categorías</option>
            <option>Sala</option>
            <option>Comedor</option>
            <option>Dormitorio</option>
            <option>Oficina</option>
          </select>
          <select className="px-4 py-2 border border-border rounded-lg bg-background">
            <option>Ordenar por</option>
            <option>Precio: Menor a Mayor</option>
            <option>Precio: Mayor a Menor</option>
            <option>Más Popular</option>
          </select>
        </div>

        <ProductGrid />
      </div>
    </ClientLayout>
  )
}
