import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Leaf, Droplets, Sun } from "lucide-react"

export function CropRecommendations() {
  const recommendations = [
    {
      crop: "Wheat",
      stage: "Flowering",
      action: "Apply phosphorus fertilizer",
      priority: "High",
      icon: Leaf,
      details: "Current growth stage requires phosphorus for grain development. Apply 50kg/hectare.",
    },
    {
      crop: "Cotton",
      stage: "Vegetative",
      action: "Increase irrigation frequency",
      priority: "Medium",
      icon: Droplets,
      details: "Soil moisture levels are below optimal. Increase watering to 2-3 times per week.",
    },
    {
      crop: "Rice",
      stage: "Tillering",
      action: "Monitor for pests",
      priority: "Low",
      icon: Sun,
      details: "Weather conditions favor pest development. Regular field inspection recommended.",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "destructive"
      case "Medium":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Crop Recommendations</CardTitle>
        <CardDescription>Personalized advice based on your crops, soil, and weather conditions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {recommendations.map((rec, index) => (
          <div key={index} className="p-4 rounded-lg border space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <rec.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">{rec.crop}</h4>
                  <p className="text-sm text-muted-foreground">{rec.stage} stage</p>
                </div>
              </div>
              <Badge variant={getPriorityColor(rec.priority) as any}>{rec.priority}</Badge>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-1">{rec.action}</h5>
              <p className="text-sm text-muted-foreground">{rec.details}</p>
            </div>

            <div className="flex space-x-2">
              <Button size="sm" variant="outline">
                View Details
              </Button>
              <Button size="sm">Mark as Done</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
