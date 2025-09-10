import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentAlerts } from "@/components/dashboard/recent-alerts"
import { CropRecommendations } from "@/components/dashboard/crop-recommendations"
import { WeatherWidget } from "@/components/dashboard/weather-widget"
import { MarketTrends } from "@/components/dashboard/market-trends"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <DashboardStats />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <CropRecommendations />
              <RecentAlerts />
            </div>

            <div className="space-y-8">
              <WeatherWidget />
              <MarketTrends />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
