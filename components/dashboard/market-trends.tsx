import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"

export function MarketTrends() {
  const trends = [
    {
      crop: "Wheat",
      price: "₹2,150",
      change: "+5.2%",
      trend: "up",
      recommendation: "Good time to sell",
    },
    {
      crop: "Cotton",
      price: "₹6,200",
      change: "-1.5%",
      trend: "down",
      recommendation: "Hold for better prices",
    },
    {
      crop: "Rice",
      price: "₹4,800",
      change: "+2.8%",
      trend: "up",
      recommendation: "Consider selling",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Trends</CardTitle>
        <CardDescription>Current prices and selling recommendations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {trends.map((trend, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium">{trend.crop}</span>
                {trend.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
              </div>
              <div className="text-sm text-muted-foreground">{trend.recommendation}</div>
            </div>
            <div className="text-right space-y-1">
              <div className="font-semibold">{trend.price}</div>
              <Badge variant={trend.trend === "up" ? "default" : "secondary"}>{trend.change}</Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
