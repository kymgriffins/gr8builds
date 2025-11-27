"use client"

import * as React from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "gradient"
  size?: "sm" | "lg"
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "sm", children, ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-2xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50"

    const variantClasses = {
      default: "bg-primary text-white hover:bg-primary/90",
      outline: "border border-border bg-transparent hover:bg-surface-accent",
      gradient: "bg-gradient-to-r from-accent to-accent-purple text-white hover:from-accent/90 hover:to-accent-purple/90"
    }

    const sizeClasses = {
      sm: "px-[12px] py-[14px] text-sm",
      lg: "px-5 py-[18px] text-base"
    }

    return (
      <button
        ref={ref}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = "Button"
