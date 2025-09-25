"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Eye } from "lucide-react"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  isNew?: boolean
  isOnSale?: boolean
  rating: number
  reviews: number
}

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Sofá Moderno 3 Plazas",
    price: 45000,
    originalPrice: 52000,
    image: "/product-sofa-modern.jpg",
    category: "Salas",
    isOnSale: true,
    rating: 4.8,
    reviews: 24,
  },
  {
    id: 2,
    name: "Mesa de Comedor Roble",
    price: 32000,
    image: "/product-dining-table.jpg",
    category: "Comedores",
    isNew: true,
    rating: 4.9,
    reviews: 18,
  },
  {
    id: 3,
    name: "Cama King Size con Cabecera",
    price: 38000,
    image: "/product-bed-king.jpg",
    category: "Dormitorios",
    rating: 4.7,
    reviews: 31,
  },
  {
    id: 4,
    name: "Escritorio Ejecutivo",
    price: 28000,
    originalPrice: 35000,
    image: "/product-desk-executive.jpg",
    category: "Oficina",
    isOnSale: true,
    rating: 4.6,
    reviews: 15,
  },
  {
    id: 5,
    name: "Lámpara de Pie LED",
    price: 8500,
    image: "/product-floor-lamp.jpg",
    category: "Iluminación",
    isNew: true,
    rating: 4.5,
    reviews: 42,
  },
  {
    id: 6,
    name: "Juego de Sillas Comedor",
    price: 24000,
    image: "/product-dining-chairs.jpg",
    category: "Comedores",
    rating: 4.8,
    reviews: 28,
  },
  {
    id: 7,
    name: "Armario 4 Puertas",
    price: 42000,
    image: "/product-wardrobe.jpg",
    category: "Dormitorios",
    rating: 4.7,
    reviews: 19,
  },
  {
    id: 8,
    name: "Mesa de Centro Cristal",
    price: 15000,
    originalPrice: 18000,
    image: "/product-coffee-table.jpg",
    category: "Salas",
    isOnSale: true,
    rating: 4.4,
    reviews: 33,
  },
]

export function ProductGrid() {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const addToCart = (product: Product) => {
    // This would integrate with your cart state management
    console.log("Added to cart:", product.name)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {featuredProducts.map((product) => (
        <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
          <div className="relative">
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.isNew && <Badge className="bg-secondary text-secondary-foreground">Nuevo</Badge>}
              {product.isOnSale && <Badge variant="destructive">Oferta</Badge>}
            </div>

            {/* Action Buttons */}
            <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="secondary"
                size="sm"
                className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.includes(product.id) ? "fill-red-500 text-red-500" : "text-gray-600"
                  }`}
                />
              </Button>
              <Button variant="secondary" size="sm" className="w-8 h-8 p-0 bg-white/90 hover:bg-white">
                <Eye className="w-4 h-4 text-gray-600" />
              </Button>
            </div>

            {/* Quick Add to Cart */}
            <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button className="w-full bg-primary hover:bg-primary/90" size="sm" onClick={() => addToCart(product)}>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Agregar
              </Button>
            </div>
          </div>

          <CardContent className="p-4">
            <div className="mb-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.category}</p>
              <h3 className="font-semibold text-foreground line-clamp-2 text-balance">{product.name}</h3>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-xs ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({product.reviews})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-primary">₡{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ₡{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
