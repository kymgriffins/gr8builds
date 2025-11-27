// Gr8 Design Tokens - 2025 Specification
// Referenced across components as "gr8-design-tokens.*"

export const spacing = {
  space: {
    2: 'var(--spacing-0_5)',  // 2px
    4: 'var(--spacing-1)',    // 4px
    8: 'var(--spacing-2)',    // 8px
    12: 'var(--spacing-3)',   // 12px
    16: 'var(--spacing-4)',   // 16px
    20: 'var(--spacing-5)',   // 20px
    24: 'var(--spacing-6)',   // 24px
    32: 'var(--spacing-8)',   // 32px
    48: 'var(--spacing-12)',  // 48px
    64: 'var(--spacing-16)',  // 64px
    80: 'var(--spacing-20)',  // 80px
    120: 'var(--spacing-30)'  // 120px
  },

  // Specific spacing mapped to spec references
  space2: 'var(--spacing-0_5)',
  space4: 'var(--spacing-1)',
  space8: 'var(--spacing-2)',
  space12: 'var(--spacing-3)',
  space16: 'var(--spacing-4)',
  space20: 'var(--spacing-5)',
  space24: 'var(--spacing-6)',
  space32: 'var(--spacing-8)',
  space48: 'var(--spacing-12)',
  space64: 'var(--spacing-16)',
  space80: 'var(--spacing-20)',
  space120: 'var(--spacing-30)'
}

export const colors = {
  primary: 'var(--color-primary)',
  accent: 'var(--color-accent)',
  accentPurple: 'var(--color-accent-purple)',
  surface: 'var(--color-surface)',
  surfaceLight: 'var(--color-surface-light)',
  surfaceAccent: 'var(--color-surface-accent)',
  border: 'var(--color-border)',
  borderLight: 'var(--color-border-light)',
  text: 'var(--color-text)',
  textLight: 'var(--color-text-light)',
  textMuted: 'var(--color-text-muted)',
  info: 'var(--color-info)',
  warning: 'var(--color-warning)',
  danger: 'var(--color-danger)',

  // Brand gradient
  gradient: {
    default: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-purple) 100%)'
  }
}

export const typography = {
  fontFamily: {
    display: 'var(--font-display)',
    body: 'var(--font-body)',
    mono: 'var(--font-mono)'
  },
  fontSize: {
    h1: 'text-5xl lg:text-6xl xl:text-7xl',
    h2: 'text-h2',
    h3: 'text-2xl',
    body: 'text-base',
    small: 'text-sm'
  },
  fontWeight: {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold'
  },
  lineHeight: {
    tight: 'leading-tight',
    normal: 'leading-normal',
    relaxed: 'leading-relaxed'
  }
}

export const motion = {
  standard: 'cubic-bezier(0.2, 0.9, 0.3, 1)',
  sharp: 'cubic-bezier(0.3, 0.7, 0, 1)',
  gentle: 'cubic-bezier(0.22, 0.8, 0.3, 1)',

  duration: {
    short: '120ms',
    medium: '240ms',
    long: '480ms'
  },

  staggerBase: 0.04,
  parallaxLayers: {
    y: [-10, 10, 4, 'mirror', 'easeInOut']
  },
  ctaPulsePeriod: 8,
  hoverLift: {
    y: -4,
    scale: 1.02,
    transition: { duration: '140ms' }
  }
}

export const layout = {
  hero: {
    padTop: 'var(--section-hero-padding)',
    padBottom: 'var(--section-hero-padding)',
    columns: 2
  },
  nav: {
    height: 'var(--component-nav-height)',
    horizontalPadding: 'var(--gutter-desktop)'
  },
  footer: {
    padTop: 'var(--section-footer-padding)',
    padBottom: 'var(--section-footer-padding)'
  },
  dashboard: {
    sidebarWidth: '280px',
    contentPadding: 'var(--spacing-8)'
  }
}

export const components = {
  card: {
    border: 'var(--color-border)',
    padding: 'var(--spacing-6)',
    radius: 'var(--component-card-radius)'
  },
  button: {
    padding: 'var(--component-button-padding)',
    gap: 'var(--component-button-gap)',
    radius: '12px',
    border: '1px solid var(--color-border)'
  }
}

export const grid = {
  columnGapTwoCol: 'var(--grid-two-column-gap)',
  columnGapThreeCol: 'var(--grid-three-column-gap)'
}

export const radii = {
  radius12: '12px',
  radius20: '20px'
}

export const shadows = {
  card: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  cardHover: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
}
