"use client"

import { Button } from "@/components/ui/button"
import { ArrowUp, Twitter, Linkedin, Github } from "lucide-react"
import Link from "next/link"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="section-footer bg-[#050505]">
      <div className="container content">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="text-2xl font-display font-bold text-white">
              Gr8
            </div>
            <p className="text-white/70 leading-relaxed">
              The complete platform for construction and development projects.
              Secure, smart, and scalable solutions.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Product Column */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold">Product</h3>
            <div className="space-y-4">
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Features
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Pricing
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                API
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Integrations
              </Link>
            </div>
          </div>

          {/* Company Column */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold">Company</h3>
            <div className="space-y-4">
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                About
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Blog
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Careers
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Support Column */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold">Support</h3>
            <div className="space-y-4">
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Help Center
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Documentation
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                System Status
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Security
              </Link>
              <Link href="#" className="block text-white/60 hover:text-white transition-colors">
                Compliance
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-16 pt-8 border-t border-white/12 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-white/60 text-sm">
            © 2025 Gr8. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">
              Terms of Service
            </Link>
            <Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">
              Privacy Policy
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="border-white/25 hover:border-white hover:bg-white hover:text-black rounded-full"
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
