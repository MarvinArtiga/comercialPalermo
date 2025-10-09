"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { createClient } from "@/lib/supabase/client"

interface CartItem {
  id: string
  quantity: number
  products: {
    id: string
    name: string
    price: number
    image_url: string
    stock: number
  }
}

export function ShoppingCartButton() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    checkAuth()
    fetchCart()

    // Listen for cart updates
    const handleCartUpdate = () => fetchCart()
    window.addEventListener("cartUpdated", handleCartUpdate)

    return () => window.removeEventListener("cartUpdated", handleCartUpdate)
  }, [])

  const checkAuth = async () => {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    setIsAuthenticated(!!user)
  }

  const fetchCart = async () => {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      setCartItems([])
      return
    }

    try {
      const response = await fetch("/api/cart")
      const data = await response.json()

      if (!data.error) {
        setCartItems(data.cartItems || [])
      }
    } catch (err) {
      console.error("Error fetching cart:", err)
    }
  }

  const updateQuantity = async (cartItemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      await removeItem(cartItemId)
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/cart", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cart_item_id: cartItemId,
          quantity: newQuantity,
        }),
      })

      const data = await response.json()

      if (data.error) throw new Error(data.error)

      await fetchCart()
    } catch (err: any) {
      alert("Error al actualizar cantidad: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const removeItem = async (cartItemId: string) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/cart?id=${cartItemId}`, {
        method: "DELETE",
      })

      const data = await response.json()

      if (data.error) throw new Error(data.error)

      await fetchCart()
    } catch (err: any) {
      alert("Error al eliminar producto: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const createOrder = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
      })

      const data = await response.json()

      if (data.error) throw new Error(data.error)

      alert("¡Pedido creado exitosamente!")
      await fetchCart()
      setIsOpen(false)
    } catch (err: any) {
      alert("Error al crear pedido: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cartItems.reduce((sum, item) => sum + item.products.price * item.quantity, 0)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <ShoppingCart className="w-4 h-4" />
          {totalItems > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 w-5 h-5 text-xs p-0 flex items-center justify-center"
            >
              {totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Carrito de Compras</SheetTitle>
          <SheetDescription>
            {!isAuthenticated
              ? "Inicia sesión para ver tu carrito"
              : totalItems > 0
                ? `${totalItems} artículo${totalItems > 1 ? "s" : ""} en tu carrito`
                : "Tu carrito está vacío"}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          {!isAuthenticated ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Inicia sesión para ver tu carrito</p>
              <Button
                onClick={() => {
                  setIsOpen(false)
                  window.location.href = "/"
                }}
              >
                Iniciar Sesión
              </Button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Tu carrito está vacío</p>
              <Button className="mt-4" onClick={() => setIsOpen(false)}>
                Continuar Comprando
              </Button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <img
                          src={item.products.image_url || "/placeholder.svg?height=100&width=100"}
                          alt={item.products.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{item.products.name}</h4>
                          <p className="text-primary font-semibold">${item.products.price.toLocaleString()}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-8 h-8 p-0 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={loading}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-8 h-8 p-0 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={loading || item.quantity >= item.products.stock}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="w-8 h-8 p-0 text-destructive hover:text-destructive"
                              onClick={() => removeItem(item.id)}
                              disabled={loading}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold">Total:</span>
                  <span className="font-bold text-lg text-primary">${totalPrice.toLocaleString()}</span>
                </div>
                <div className="space-y-2">
                  <Button className="w-full" size="lg" onClick={createOrder} disabled={loading}>
                    {loading ? "Procesando..." : "Proceder al Pago"}
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => setIsOpen(false)}>
                    Continuar Comprando
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
