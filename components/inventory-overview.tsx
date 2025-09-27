import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const inventoryData = [
  {
    category: "Sofás y Sillones",
    total: 45,
    available: 32,
    percentage: 71,
  },
  {
    category: "Mesas y Sillas",
    total: 78,
    available: 65,
    percentage: 83,
  },
  {
    category: "Camas y Colchones",
    total: 34,
    available: 18,
    percentage: 53,
  },
  {
    category: "Escritorios",
    total: 23,
    available: 20,
    percentage: 87,
  },
  {
    category: "Decoración",
    total: 156,
    available: 142,
    percentage: 91,
  },
]

const getProgressColor = (percentage: number) => {
  if (percentage >= 80) return "bg-primary"
  if (percentage >= 60) return "bg-accent"
  return "bg-destructive"
}

export function InventoryOverview() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Inventario por Categoría</CardTitle>
        <CardDescription>Estado actual del inventario por categorías de productos</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {inventoryData.map((item) => (
            <div key={item.category} className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-foreground">{item.category}</p>
                <p className="text-sm text-muted-foreground">
                  {item.available}/{item.total}
                </p>
              </div>
              <Progress value={item.percentage} className="h-2" />
              <p className="text-xs text-muted-foreground">{item.percentage}% disponible</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
