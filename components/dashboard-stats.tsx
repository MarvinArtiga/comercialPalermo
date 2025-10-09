import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, Users, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Productos Totales",
    value: "1,247",
    change: "+12%",
    changeType: "positive" as const,
    icon: Package,
  },
  {
    title: "Pedidos del Mes",
    value: "89",
    change: "+23%",
    changeType: "positive" as const,
    icon: ShoppingCart,
  },
  {
    title: "Clientes Activos",
    value: "456",
    change: "+8%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Ventas del Mes",
    value: "$45,231",
    change: "+15%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              <span className={`font-medium ${stat.changeType === "positive" ? "text-primary" : "text-destructive"}`}>
                {stat.change}
              </span>{" "}
              desde el mes pasado
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
