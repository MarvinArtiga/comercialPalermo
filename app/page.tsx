import { ProductCarousel } from "@/components/product-carousel"
import { ProductGrid } from "@/components/product-grid"
import { Button } from "@/components/ui/button"
import { ShoppingCartButton } from "@/components/shopping-cart"
import { Menu, Search, LogIn } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="Comercial Palermo" className="w-10 h-10 object-contain" />
              <div className="hidden sm:block">
                <h1 className="font-bold text-foreground">Comercial Palermo</h1>
                <p className="text-xs text-muted-foreground">Muebles y más...</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Inicio
              </Link>
              <Link href="/productos" className="text-foreground hover:text-primary transition-colors">
                Productos
              </Link>
              <Link href="/categorias" className="text-foreground hover:text-primary transition-colors">
                Categorías
              </Link>
              <Link href="/ofertas" className="text-foreground hover:text-primary transition-colors">
                Ofertas
              </Link>
              <Link href="/nosotros" className="text-foreground hover:text-primary transition-colors">
                Nosotros
              </Link>
              <Link href="/contacto" className="text-foreground hover:text-primary transition-colors">
                Contacto
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                <Search className="w-4 h-4" />
              </Button>

              <ShoppingCartButton />

              {/* Admin Login Button */}
              <Link href="/admin/login">
                <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2 bg-transparent">
                  <LogIn className="w-4 h-4" />
                  Admin
                </Button>
              </Link>

              {/* Mobile Menu */}
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Transforma tu hogar con estilo
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty">
              Descubre nuestra colección de muebles de alta calidad para cada espacio de tu hogar
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/productos">
                <Button size="lg">Ver Productos</Button>
              </Link>
              <Link href="/ofertas">
                <Button size="lg" variant="outline">
                  Ver Ofertas
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 lg:px-6">
          <h2 className="text-3xl font-bold text-foreground mb-8">Productos Destacados</h2>
          <ProductCarousel />
        </div>
      </section>

      {/* All Products Grid */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">Todos los Productos</h2>
            <Link href="/productos">
              <Button variant="ghost">Ver todos →</Button>
            </Link>
          </div>
          <ProductGrid />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border mt-16">
        <div className="container mx-auto px-4 lg:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/logo.png" alt="Comercial Palermo" className="w-8 h-8 object-contain" />
                <h3 className="font-bold text-foreground">Comercial Palermo</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Tu tienda de confianza para muebles y decoración del hogar.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contacto</h4>
              <p className="text-muted-foreground text-sm">Tel: 6042-6754</p>
              <p className="text-muted-foreground text-sm">Email: info@comercialpalermo.com</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Horarios</h4>
              <p className="text-muted-foreground text-sm">Lun - Vie: 8:00 AM - 6:00 PM</p>
              <p className="text-muted-foreground text-sm">Sáb: 8:00 AM - 4:00 PM</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
