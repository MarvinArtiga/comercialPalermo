"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCartButton } from "@/components/shopping-cart"
import { Menu, Search, User, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {  LogIn } from "lucide-react"

interface ClientLayoutProps {
  children: React.ReactNode
}

export function ClientLayout({ children }: ClientLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()

  const handleLogout = () => {
    router.push("/")
  }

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
              <Link href="/tienda/productos" className="text-foreground hover:text-primary transition-colors">
                Productos
              </Link>
              <Link href="/tienda/categorias" className="text-foreground hover:text-primary transition-colors">
                Categorías
              </Link>
              <Link href="/tienda/ofertas" className="text-foreground hover:text-primary transition-colors">
                Ofertas
              </Link>
              <Link href="/tienda/nosotros" className="text-foreground hover:text-primary transition-colors">
                Nosotros
              </Link>
              <Link href="/tienda/contacto" className="text-foreground hover:text-primary transition-colors">
                Contacto
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              {/* <Button variant="ghost" size="sm" className="hidden sm:flex">
                <Search className="w-4 h-4" />
              </Button> */}

              <ShoppingCartButton />

              {/* User Menu */}
               <div className="hidden sm:flex items-center gap-2">
                {/* <Button variant="ghost" size="sm">
                  <User className="w-4 h-4" />
                </Button> */}
               {/* Admin Login Button */}
              <Link href="/admin/login">
                <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2 bg-transparent">
                  <LogIn className="w-4 h-4" />
                  Admin
                </Button>
              </Link>
              </div> 

              {/* Mobile Menu */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border py-4">
              <nav className="flex flex-col space-y-2">
                <Link href="/tienda" className="px-2 py-1 text-foreground hover:text-primary transition-colors">
                  Inicio
                </Link>
                <Link
                  href="/tienda/productos"
                  className="px-2 py-1 text-foreground hover:text-primary transition-colors"
                >
                  Productos
                </Link>
                <Link
                  href="/tienda/categorias"
                  className="px-2 py-1 text-foreground hover:text-primary transition-colors"
                >
                  Categorías
                </Link>
                <Link href="/tienda/ofertas" className="px-2 py-1 text-foreground hover:text-primary transition-colors">
                  Ofertas
                </Link>
                <Link
                  href="/tienda/nosotros"
                  className="px-2 py-1 text-foreground hover:text-primary transition-colors"
                >
                  Nosotros
                </Link>
                <Link
                  href="/tienda/contacto"
                  className="px-2 py-1 text-foreground hover:text-primary transition-colors"
                >
                  Contacto
                </Link>
                <div className="flex items-center gap-2 px-2 py-1">
                  <Button variant="ghost" size="sm" onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Cerrar Sesión
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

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
