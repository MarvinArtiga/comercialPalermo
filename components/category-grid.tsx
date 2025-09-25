import { Card, CardContent } from "@/components/ui/card"
import { Sofa, Utensils, Bed, Briefcase, Lamp, Home } from "lucide-react"

const categories = [
  {
    id: 1,
    name: "Salas",
    icon: Sofa,
    count: 45,
    image: "/category-living-room.jpg",
  },
  {
    id: 2,
    name: "Comedores",
    icon: Utensils,
    count: 32,
    image: "/category-dining-room.jpg",
  },
  {
    id: 3,
    name: "Dormitorios",
    icon: Bed,
    count: 28,
    image: "/category-bedroom.jpg",
  },
  {
    id: 4,
    name: "Oficina",
    icon: Briefcase,
    count: 18,
    image: "/category-office.jpg",
  },
  {
    id: 5,
    name: "Iluminación",
    icon: Lamp,
    count: 24,
    image: "/category-lighting.jpg",
  },
  {
    id: 6,
    name: "Decoración",
    icon: Home,
    count: 36,
    image: "/category-decoration.jpg",
  },
]

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((category) => (
        <Card key={category.id} className="group cursor-pointer hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="relative mb-4">
              <img
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                className="w-full h-24 object-cover rounded-lg mb-3"
              />
              <div className="absolute inset-0 bg-primary/10 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <category.icon className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
            <p className="text-sm text-muted-foreground">{category.count} productos</p>
            
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
