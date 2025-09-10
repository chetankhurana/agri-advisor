import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Bug, CloudRain, Camera, TrendingUp, MessageCircle } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Leaf,
      title: "Crop Selection Advisory",
      description:
        "Get personalized crop recommendations based on your soil type, weather conditions, and historical data.",
      color: "text-green-600",
    },
    {
      icon: Bug,
      title: "Pest & Disease Detection",
      description: "Upload images of affected crops to identify pests and diseases with AI-powered image recognition.",
      color: "text-red-600",
    },
    {
      icon: CloudRain,
      title: "Weather-based Alerts",
      description: "Receive timely alerts and predictive insights based on local weather patterns and forecasts.",
      color: "text-blue-600",
    },
    {
      icon: Camera,
      title: "Soil Health Analysis",
      description: "Get soil health recommendations and fertilizer guidance through image analysis and data inputs.",
      color: "text-amber-600",
    },
    {
      icon: TrendingUp,
      title: "Market Price Tracking",
      description: "Stay updated with real-time crop prices and market trends to optimize your selling strategy.",
      color: "text-primary",
    },
    {
      icon: MessageCircle,
      title: "Voice & Chat Support",
      description: "Interact with our AI assistant through voice commands or text chat in your preferred language.",
      color: "text-secondary",
    },
  ]

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Comprehensive Agricultural Solutions</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Our AI-powered platform provides end-to-end support for modern farming, from crop planning to harvest
            optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-background flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
