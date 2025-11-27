"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
      <nav className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-display font-bold text-primary">
            Gr8
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5">
            <Link href="#features" className="text-text-light hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-text-light hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="#about" className="text-text-light hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#contact" className="text-text-light hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm">
              Sign In
            </Button>
            <Button size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-text-light hover:text-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-border space-y-4">
            <Link href="#features" className="block text-text-light hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="block text-text-light hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="#about" className="block text-text-light hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#contact" className="block text-text-light hover:text-primary transition-colors">
              Contact
            </Link>
            <div className="pt-4 space-y-3">
              <Button variant="outline" size="sm" className="w-full">
                Sign In
              </Button>
              <Button size="sm" className="w-full">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
