import { ClientLayout } from "@/components/client-layout"
import { CategoryGrid } from "@/components/category-grid"

export default function CategoriasPage() {
  return (
    <ClientLayout>
      <div className="container mx-auto px-4 lg:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Categorías</h1>
          <p className="text-muted-foreground">
            Explora nuestras diferentes categorías de muebles y encuentra lo que necesitas para tu hogar.
          </p>
        </div>

        <CategoryGrid />
      </div>
    </ClientLayout>
  )
}
