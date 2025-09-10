import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, Sun, CloudRain, Wind } from "lucide-react"

export function WeatherWidget() {
  const weatherData = {
    current: {
      temp: "28°C",
      condition: "Partly Cloudy",
      humidity: "65%",
      windSpeed: "12 km/h",
      icon: Cloud,
    },
    forecast: [
      { day: "Today", high: "32°", low: "24°", icon: Sun, condition: "Sunny" },
      { day: "Tomorrow", high: "29°", low: "22°", icon: CloudRain, condition: "Rain" },
      { day: "Thu", high: "26°", low: "20°", icon: CloudRain, condition: "Heavy Rain" },
      { day: "Fri", high: "30°", low: "23°", icon: Cloud, condition: "Cloudy" },
    ],
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weather Forecast</CardTitle>
        <CardDescription>Current conditions and 4-day forecast</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Weather */}
        <div className="text-center space-y-2">
          <weatherData.current.icon className="h-12 w-12 mx-auto text-primary" />
          <div className="text-3xl font-bold">{weatherData.current.temp}</div>
          <div className="text-sm text-muted-foreground">{weatherData.current.condition}</div>
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-muted-foreground">Humidity:</span>
            <span className="font-medium">{weatherData.current.humidity}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Wind className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">Wind:</span>
            <span className="font-medium">{weatherData.current.windSpeed}</span>
          </div>
        </div>

        {/* Forecast */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium">4-Day Forecast</h4>
          {weatherData.forecast.map((day, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <day.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{day.day}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <span className="font-medium">{day.high}</span>
                <span className="text-muted-foreground">{day.low}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
