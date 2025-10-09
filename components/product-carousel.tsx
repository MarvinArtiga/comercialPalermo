"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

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
]

export function ProductCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-lg bg-muted">
      {/* Carousel Images */}
      <div
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {carouselImages.map((image) => (
          <div key={image.id} className="relative w-full h-full flex-shrink-0">
            <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />
            {/* Content */}
            <div className="absolute inset-0 flex items-center justify-center text-center text-white">
              <div className="max-w-2xl px-4">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">{image.title}</h2>
                <p className="text-lg md:text-xl mb-6 text-pretty">{image.description}</p>
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Ver Productos
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-0"
        onClick={prevSlide}
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-0"
        onClick={nextSlide}
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}
