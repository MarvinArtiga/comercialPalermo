import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const recentOrders = [
  {
    id: "ORD-001",
    customer: "María González",
    product: "Sofá 3 Plazas",
    amount: "$1,250",
    status: "Completado",
    date: "2024-01-15",
  },
  {
    id: "ORD-002",
    customer: "Carlos Rodríguez",
    product: "Mesa de Comedor",
    amount: "$850",
    status: "En Proceso",
    date: "2024-01-14",
  },
  {
    id: "ORD-003",
    customer: "Ana Martínez",
    product: "Cama Queen Size",
    amount: "$1,100",
    status: "Pendiente",
    date: "2024-01-13",
  },
  {
    id: "ORD-004",
    customer: "Luis Fernández",
    product: "Escritorio Ejecutivo",
    amount: "$650",
    status: "Completado",
    date: "2024-01-12",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "Completado":
      return "bg-primary/10 text-primary border-primary/20"
    case "En Proceso":
      return "bg-accent/10 text-accent border-accent/20"
    case "Pendiente":
      return "bg-secondary/10 text-secondary-foreground border-secondary/20"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function RecentOrders() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Pedidos Recientes</CardTitle>
        <CardDescription>Últimos pedidos realizados en la tienda</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground">{order.customer}</p>
                  <Badge variant="outline" className={getStatusColor(order.status)}>
                    {order.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{order.product}</p>
                <p className="text-xs text-muted-foreground">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">{order.amount}</p>
                <p className="text-xs text-muted-foreground">{order.id}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
