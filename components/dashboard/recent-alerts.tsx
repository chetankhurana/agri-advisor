import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CloudRain, Bug } from "lucide-react"

export function RecentAlerts() {
  const alerts = [
    {
      type: "weather",
      title: "Heavy Rain Expected",
      description: "Rainfall predicted for next 3 days. Consider drainage measures.",
      time: "2 hours ago",
      severity: "high",
      icon: CloudRain,
    },
    {
      type: "pest",
      title: "Aphid Detection",
      description: "Early signs of aphids detected in cotton field. Treatment recommended.",
      time: "1 day ago",
      severity: "medium",
      icon: Bug,
    },
    {
      type: "general",
      title: "Fertilizer Application Due",
      description: "Optimal time for nitrogen application in wheat crop.",
      time: "2 days ago",
      severity: "low",
      icon: AlertTriangle,
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
        <CardDescription>Important notifications and recommendations for your crops</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 rounded-lg border">
            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
              <alert.icon className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">{alert.title}</h4>
                <Badge variant={getSeverityColor(alert.severity) as any}>{alert.severity}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{alert.description}</p>
              <p className="text-xs text-muted-foreground">{alert.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
