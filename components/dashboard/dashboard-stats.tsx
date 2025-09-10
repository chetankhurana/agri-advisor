import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, TrendingUp, AlertTriangle, Calendar } from "lucide-react"

export function DashboardStats() {
  const stats = [
    {
      title: "Active Crops",
      value: "3",
      description: "Wheat, Rice, Cotton",
      icon: Leaf,
      color: "text-green-600",
    },
    {
      title: "Avg. Yield Increase",
      value: "+28%",
      description: "Compared to last season",
      icon: TrendingUp,
      color: "text-primary",
    },
    {
      title: "Active Alerts",
      value: "2",
      description: "Weather & pest warnings",
      icon: AlertTriangle,
      color: "text-orange-600",
    },
    {
      title: "Days to Harvest",
      value: "45",
      description: "Wheat crop ready soon",
      icon: Calendar,
      color: "text-blue-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
