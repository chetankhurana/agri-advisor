import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Punjab",
      avatar: "/indian-farmer-portrait.jpg",
      rating: 5,
      quote:
        "AgriAdvisor helped me increase my wheat yield by 30% this season. The AI recommendations were spot-on for my soil conditions.",
      crop: "Wheat Farmer",
    },
    {
      name: "Priya Sharma",
      location: "Maharashtra",
      avatar: "/indian-female-farmer.png",
      rating: 5,
      quote:
        "The pest detection feature saved my cotton crop. I got early warnings and treatment advice that prevented major losses.",
      crop: "Cotton Farmer",
    },
    {
      name: "Suresh Patel",
      location: "Gujarat",
      avatar: "/indian-farmer-with-mustache-portrait.jpg",
      rating: 5,
      quote: "Market price alerts helped me sell my tomatoes at the right time. Made 25% more profit than last year!",
      crop: "Vegetable Farmer",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Success Stories from Farmers</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Join thousands of farmers who have transformed their agricultural practices with our AI-powered advisory
            platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <blockquote className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.quote}"</blockquote>

                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.crop} • {testimonial.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
