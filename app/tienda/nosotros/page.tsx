import { ClientLayout } from "@/components/client-layout"

export default function NosotrosPage() {
  return (
    <ClientLayout>
      <div className="container mx-auto px-4 lg:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-8">Sobre Comercial Palermo</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Nuestra Historia</h2>
              <p className="text-muted-foreground mb-4">
                Comercial Palermo ha sido parte de la comunidad durante más de 20 años, ofreciendo muebles de calidad y
                un servicio excepcional a nuestros clientes.
              </p>
              <p className="text-muted-foreground">
                Comenzamos como una pequeña tienda familiar y hemos crecido hasta convertirnos en una de las tiendas de
                muebles más confiables de la región.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Nuestra Misión</h2>
              <p className="text-muted-foreground mb-4">
                Ayudar a nuestros clientes a crear espacios hermosos y funcionales en sus hogares con muebles de calidad
                a precios accesibles.
              </p>
              <p className="text-muted-foreground">
                Nos comprometemos a brindar un servicio personalizado y productos que superen las expectativas de
                nuestros clientes.
              </p>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-foreground mb-4">¿Por qué elegirnos?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="font-semibold text-foreground mb-2">Calidad Garantizada</h3>
                <p className="text-muted-foreground text-sm">
                  Todos nuestros productos pasan por estrictos controles de calidad
                </p>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground mb-2">Precios Competitivos</h3>
                <p className="text-muted-foreground text-sm">
                  Ofrecemos los mejores precios del mercado sin comprometer la calidad
                </p>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground mb-2">Servicio Personalizado</h3>
                <p className="text-muted-foreground text-sm">
                  Nuestro equipo te ayuda a encontrar exactamente lo que necesitas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  )
}
