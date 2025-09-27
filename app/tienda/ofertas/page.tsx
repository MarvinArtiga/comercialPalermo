import { ClientLayout } from "@/components/client-layout"
import { ProductGrid } from "@/components/product-grid"
import { Badge } from "@/components/ui/badge"

export default function OfertasPage() {
  return (
    <ClientLayout>
      <div className="container mx-auto px-4 lg:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-foreground">Ofertas Especiales</h1>
            <Badge variant="destructive" className="text-sm">
              Hasta 30% OFF
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Aprovecha nuestras mejores ofertas en muebles seleccionados. ¡Ofertas por tiempo limitado!
          </p>
        </div>

        <ProductGrid />
      </div>
    </ClientLayout>
  )
}
