import { Button } from "@/components/ui/button"
import { ArrowRight, Smartphone, Globe, BarChart3 } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/indian-farmer-using-smartphone-in-green-agricultur.jpg"
          alt="Farmer using technology in field"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Empowering Farmers with <span className="text-primary">AI-Powered</span> Advisory
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
            Get personalized, real-time crop advisory services tailored to your soil, weather, and location. Make
            informed decisions and maximize your harvest with our multilingual AI assistant.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8 py-6">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
              Watch Demo
            </Button>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Smartphone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Mobile & Voice Support</h3>
              <p className="text-muted-foreground">
                Access advisory services through mobile app with voice support for low-literate users
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <Globe className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Multilingual AI</h3>
              <p className="text-muted-foreground">
                Get advice in your local language with our AI chatbot supporting multiple Indian languages
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-time Market Data</h3>
              <p className="text-muted-foreground">
                Track crop prices and market trends to make informed selling decisions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
