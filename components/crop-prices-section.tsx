import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

export function CropPricesSection() {
  const cropPrices = [
    {
      name: "Wheat",
      price: "₹2,150",
      unit: "per quintal",
      change: "+5.2%",
      trend: "up",
      market: "Delhi Mandi",
    },
    {
      name: "Rice (Basmati)",
      price: "₹4,800",
      unit: "per quintal",
      change: "+2.8%",
      trend: "up",
      market: "Punjab Mandi",
    },
    {
      name: "Cotton",
      price: "₹6,200",
      unit: "per quintal",
      change: "-1.5%",
      trend: "down",
      market: "Gujarat Mandi",
    },
    {
      name: "Sugarcane",
      price: "₹350",
      unit: "per quintal",
      change: "0.0%",
      trend: "stable",
      market: "UP Mandi",
    },
    {
      name: "Tomato",
      price: "₹1,800",
      unit: "per quintal",
      change: "+12.5%",
      trend: "up",
      market: "Karnataka Mandi",
    },
    {
      name: "Onion",
      price: "₹2,400",
      unit: "per quintal",
      change: "+8.3%",
      trend: "up",
      market: "Maharashtra Mandi",
    },
  ]

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-600 bg-green-50"
      case "down":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <section id="prices" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Today's Market Prices</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Stay informed with real-time crop prices from major mandis across India. Make data-driven decisions for your
            harvest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cropPrices.map((crop, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{crop.name}</CardTitle>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(crop.trend)}
                    <Badge variant="secondary" className={getTrendColor(crop.trend)}>
                      {crop.change}
                    </Badge>
                  </div>
                </div>
                <CardDescription>{crop.market}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-primary">{crop.price}</span>
                  <span className="text-sm text-muted-foreground">{crop.unit}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4">
            Prices updated every 30 minutes • Last updated: Today, 2:30 PM IST
          </p>
          <Badge variant="outline" className="text-primary border-primary">
            View All Market Prices →
          </Badge>
        </div>
      </div>
    </section>
  )
}
