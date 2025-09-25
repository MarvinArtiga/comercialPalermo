// components/HeaderFooter.tsx
"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShoppingCartButton } from "@/components/shopping-cart";
import { Menu, Search, User, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface HeaderFooterProps {
  children?: React.ReactNode;
}

const carouselImages = [
  {
    id: 1,
    src: "/modern-living-room-furniture-sofa.jpg",
    alt: "Sala moderna",
    title: "Salas Modernas",
    description: "Comodidad y estilo para tu hogar",
  },
  {
    id: 2,
    src: "/elegant-dining-room-table-chairs.jpg",
    alt: "Comedor elegante",
    title: "Comedores Elegantes",
    description: "Perfectos para reuniones familiares",
  },
  {
    id: 3,
    src: "/bedroom-furniture-bed-wardrobe.jpg",
    alt: "Dormitorio completo",
    title: "Dormitorios Completos",
    description: "Tu espacio de descanso ideal",
  },
  {
    id: 4,
    src: "/office-furniture-desk-chair.jpg",
    alt: "Oficina en casa",
    title: "Oficina en Casa",
    description: "Productividad y confort",
  },
];

function ProductCarousel() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-lg bg-muted">
      <div className="flex transition-transform duration-500 ease-in-out h-full" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {carouselImages.map((image) => (
          <div key={image.id} className="relative w-full h-full flex-shrink-0">
            <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center text-center text-white">
              <div className="max-w-2xl px-4">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">{image.title}</h2>
                <p className="text-lg md:text-xl mb-6">{image.description}</p>
                <Button size="lg" className="bg-primary hover:bg-primary/90" type="button">Ver Productos</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button variant="ghost" size="sm" className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-0" onClick={prevSlide} type="button" aria-label="Anterior">
        <ChevronLeft className="w-6 h-6" />
      </Button>
      <Button variant="ghost" size="sm" className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-0" onClick={nextSlide} type="button" aria-label="Siguiente">
        <ChevronRight className="w-6 h-6" />
      </Button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

// --- NUEVA SECCIÓN DE OFERTAS ---
const ofertas = [
  {
    id: 1,
    title: "Sofá Moderno",
    discount: "25% OFF",
    image: "/modern-living-room-furniture-sofa.jpg",
  },
  {
    id: 2,
    title: "Comedor Elegante",
    discount: "30% OFF",
    image: "/elegant-dining-room-table-chairs.jpg",
  },
  {
    id: 3,
    title: "Dormitorio Completo",
    discount: "20% OFF",
    image: "/bedroom-furniture-bed-wardrobe.jpg",
  },
  {
    id: 4,
    title: "Silla de Oficina",
    discount: "15% OFF",
    image: "/office-furniture-desk-chair.jpg",
  },
];

function OfertasCreativas() {
  return (
    <section className="my-16 container mx-auto px-4 lg:px-6">
      <h2 className="text-4xl font-bold text-center mb-10 text-foreground">Ofertas Especiales</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {ofertas.map((item) => (
          <div
            key={item.id}
            className="relative overflow-hidden rounded-xl shadow-lg group hover:shadow-2xl transition-shadow duration-500 cursor-pointer"
          >
            <img src={item.image} alt={item.title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-xl font-semibold">{item.discount}</p>
              <Button size="sm" className="mt-4 bg-primary hover:bg-primary/90">Comprar Ahora</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// --- COMPONENTE PRINCIPAL ---
export default function HeaderFooter({ children }: HeaderFooterProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => router.push("/");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/tienda" className="flex items-center gap-3">
              <img src="/logo.png" alt="Comercial Palermo" className="w-10 h-10 object-contain" />
              <div className="hidden sm:block">
                <h1 className="font-bold text-foreground">Comercial Palermo</h1>
                <p className="text-xs text-muted-foreground">Muebles y más...</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/tienda" className="text-foreground hover:text-primary transition-colors">Inicio</Link>
              <Link href="/tienda/productos" className="text-foreground hover:text-primary transition-colors">Sobre nosotros</Link>
              <Link href="/tienda/categorias" className="text-foreground hover:text-primary transition-colors">Productos</Link>
              <Link href="/tienda/ofertas" className="text-foreground hover:text-primary transition-colors">Ofertas</Link>
            </nav>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="hidden sm:flex" type="button"><Search className="w-4 h-4" /></Button>
              <ShoppingCartButton />
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm" type="button"><User className="w-4 h-4" /></Button>
                <Button variant="ghost" size="sm" onClick={handleLogout} type="button"><LogOut className="w-4 h-4" /></Button>
              </div>
              <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} type="button"><Menu className="w-4 h-4" /></Button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border py-4">
              <nav className="flex flex-col space-y-2">
                <Link href="/tienda" className="px-2 py-1 text-foreground hover:text-primary transition-colors">Inicio</Link>
                <Link href="/tienda/productos" className="px-2 py-1 text-foreground hover:text-primary transition-colors">Sobre nosotros</Link>
                <Link href="/tienda/categorias" className="px-2 py-1 text-foreground hover:text-primary transition-colors">Productos</Link>
                <Link href="/tienda/ofertas" className="px-2 py-1 text-foreground hover:text-primary transition-colors">Ofertas</Link>
                <div className="flex items-center gap-2 px-2 py-1">
                  <Button variant="ghost" size="sm" onClick={handleLogout} type="button">
                    <LogOut className="w-4 h-4 mr-2" />
                    Cerrar Sesión
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* CAROUSEL */}
      <ProductCarousel />

      {/* OFERTAS CREATIVAS */}
      <OfertasCreativas />

      {/* FOOTER */}
      <footer className="bg-muted/30 border-t border-border mt-16">
        <div className="container mx-auto px-4 lg:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/logo.png" alt="Comercial Palermo" className="w-8 h-8 object-contain" />
                <h3 className="font-bold text-foreground">Comercial Palermo</h3>
              </div>
              <p className="text-muted-foreground text-sm">Tu tienda de confianza para muebles y decoración del hogar.</p>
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
  );
}
