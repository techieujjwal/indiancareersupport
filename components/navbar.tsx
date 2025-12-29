"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { useState, useEffect } from "react"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Placement", href: "/placement" },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  // <CHANGE> Add scroll state for glass morphism effect
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    // <CHANGE> Premium floating navbar with dynamic glass effect
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "glass shadow-luxury mt-4 mx-4 md:mx-8 rounded-2xl"
          : "bg-background/60 backdrop-blur-md border-b border-border/20"
      )}
    >
      <div className={cn(
        "container mx-auto px-6 flex items-center justify-between transition-all duration-300",
        isScrolled ? "h-16" : "h-20"
      )}>
        {/* <CHANGE> Enhanced logo with magnetic hover effect */}
        <Link href="/" className="flex items-center gap-3 group magnetic-container">
          <div className="relative w-10 h-10 bg-gradient-to-br from-primary to-foreground rounded-xl flex items-center justify-center text-primary-foreground font-serif text-xl shadow-luxury group-hover:shadow-luxury-lg transition-all duration-300 group-hover:rotate-6">
            <span className="relative z-10">ICS</span>
            <div className="absolute inset-0 bg-secondary/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div className="hidden lg:block">
            <span className="font-serif text-xl tracking-tight block leading-none text-gradient-luxury">
              India Career Support
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Empowering Futures
            </span>
          </div>
        </Link>

        {/* <CHANGE> Premium desktop navigation with sophisticated interactions */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative text-sm font-medium tracking-wide transition-all duration-300 py-2 group",
                pathname === link.href ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.name}
              {/* <CHANGE> Animated underline indicator */}
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-secondary to-accent transition-all duration-300",
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </Link>
          ))}
          
          {/* <CHANGE> Premium CTA button with magnetic hover */}
          <Button 
            variant="default" 
            className="rounded-full px-6 bg-gradient-to-r from-primary to-foreground hover:shadow-luxury-lg transition-all duration-300 magnetic-container group" 
            asChild
          >
            <Link href="/contact" className="flex items-center gap-2">
              Book Consultation
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </Link>
          </Button>
        </div>

        {/* <CHANGE> Enhanced mobile menu button */}
        <button 
          className="md:hidden p-2 rounded-lg hover:bg-muted/50 transition-colors" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* <CHANGE> Luxurious mobile menu with smooth animations */}
      {isOpen && (
        <div className="md:hidden glass-dark mx-4 mb-4 rounded-2xl p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-500 shadow-luxury-lg">
          {navLinks.map((link, index) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className={cn(
                "text-lg font-medium py-3 px-4 rounded-xl transition-all duration-300 animate-in fade-in slide-in-from-top-4",
                pathname === link.href 
                  ? "bg-secondary/20 text-foreground" 
                  : "text-muted-foreground hover:bg-muted/30 hover:text-foreground"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button className="w-full rounded-full mt-2 shadow-luxury" asChild>
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              Get Started
            </Link>
          </Button>
        </div>
      )}
    </nav>
  )
}
