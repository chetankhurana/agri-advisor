"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LoginDialog } from "@/components/login-dialog"
import { Sprout, Menu, X } from "lucide-react"

export function Header() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Sprout className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">AgriAdvisor</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">
              Services
            </a>
            <a href="#prices" className="text-muted-foreground hover:text-primary transition-colors">
              Market Prices
            </a>
            <a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">
              Success Stories
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
              Support
            </a>
          </nav>

          {/* Login Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" onClick={() => setIsLoginOpen(true)}>
              Login
            </Button>
            <Button onClick={() => setIsLoginOpen(true)}>Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">
                Services
              </a>
              <a href="#prices" className="text-muted-foreground hover:text-primary transition-colors">
                Market Prices
              </a>
              <a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">
                Success Stories
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                Support
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="outline" onClick={() => setIsLoginOpen(true)}>
                  Login
                </Button>
                <Button onClick={() => setIsLoginOpen(true)}>Get Started</Button>
              </div>
            </nav>
          </div>
        )}
      </div>

      <LoginDialog open={isLoginOpen} onOpenChange={setIsLoginOpen} />
    </header>
  )
}
