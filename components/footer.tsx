import { Sprout, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Sprout className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">AgriAdvisor</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Empowering farmers across India with AI-powered agricultural advisory services. Get personalized
              recommendations for better yields and sustainable farming.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@agriadvisor.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 1800-123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Crop Advisory
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Pest Detection
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Weather Alerts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Market Prices
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Soil Analysis
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  User Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Video Tutorials
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Feedback
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 AgriAdvisor. All rights reserved. Made with ❤️ for Indian farmers.</p>
        </div>
      </div>
    </footer>
  )
}
