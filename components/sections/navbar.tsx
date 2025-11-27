"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, User } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { getMotionVariant, prefersReducedMotion } from "@/lib/motion"
import { NavBarProps } from "@/lib/types"

export function NavBar({
  logo,
  links,
  primaryCTA,
  userMenu,
  compact = false
}: NavBarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const reduceMotion = prefersReducedMotion()

  const fadeVariant = getMotionVariant('fadeUp', reduceMotion)

  return (
    <motion.header
      initial="initial"
      animate="animate"
      variants={fadeVariant}
      className={`
        fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/12
        ${compact ? 'py-2' : 'py-4'}
      `}
      style={{ height: compact ? 'var(--nav-height-compacted)' : 'var(--component-nav-height)' }}
    >
      <nav className="container" role="navigation" aria-label="Main navigation">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex-shrink-0">
            {logo ? (
              typeof logo === 'string' ? (
                <Link href="/" className="text-2xl font-display font-bold text-white">
                  {logo}
                </Link>
              ) : (
                <Link href="/">{logo}</Link>
              )
            ) : (
              <Link href="/" className="text-2xl font-display font-bold text-white">
                Gr8
              </Link>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5">
            {links.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="text-white/70 hover:text-white transition-colors"
                aria-label={link.ariaLabel}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA and User Menu */}
          <div className="hidden md:flex items-center gap-4">
            {userMenu && (
              <button
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                aria-label="User menu"
              >
                {userMenu.avatar ? (
                  <img src={userMenu.avatar} alt="" className="w-8 h-8 rounded-full" />
                ) : (
                  <User className="w-5 h-5" />
                )}
              </button>
            )}

            {primaryCTA && (
              <Link href={primaryCTA.href}>
                <button className="bg-white text-black hover:bg-white/90 px-6 py-3 rounded-2xl font-semibold transition-colors">
                  {primaryCTA.label}
                </button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={getMotionVariant('scaleIn', false)}
              className="md:hidden py-6 border-t border-white/12 space-y-4 bg-[#050505]"
            >
              {links.map((link, i) => (
                <Link
                  key={i}
                  href={link.href}
                  className="block text-text-light hover:text-primary transition-colors"
                  aria-label={link.ariaLabel}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-4 space-y-3">
                {userMenu && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-white/5">
                    {userMenu.avatar ? (
                      <img src={userMenu.avatar} alt="" className="w-8 h-8 rounded-full" />
                    ) : (
                      <User className="w-5 h-5" />
                    )}
                    <span className="text-sm">User Menu</span>
                  </div>
                )}

                {primaryCTA && (
                  <Link href={primaryCTA.href} onClick={() => setIsOpen(false)}>
                    <button className="w-full bg-accent text-white hover:bg-accent/90 px-6 py-3 rounded-2xl font-semibold transition-colors">
                      {primaryCTA.label}
                    </button>
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
