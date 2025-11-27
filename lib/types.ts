// Gr8 Component Types - Based on gr8-component-spec dataModels

// Project types
export interface Project {
  id: string
  title: string
  vertical: 'debuild' | 'devbuild' | 'medbuild' | 'bizbuild'
  budget: number
  currency: string
  ownerId: string
  status: ProjectStatus
  milestones: Milestone[]
  createdAt: Date | string
  updatedAt: Date | string
}

export type ProjectStatus = 'draft' | 'active' | 'completed' | 'disputed' | 'cancelled'

// Milestone types
export interface Milestone {
  id: string
  title: string
  amount: number
  dueDate: Date | string | null
  deliverables: string[]
  status: MilestoneStatus
  evidence: Evidence[]
}

export type MilestoneStatus = 'pending' | 'submitted' | 'approved' | 'disputed' | 'released' | 'cancelled'

// Evidence types
export interface Evidence {
  id: string
  type: 'image' | 'video' | 'pdf' | 'log'
  src: string
  hash: string
  uploadedBy: string
  ts: Date | string
  annotations?: Annotation[]
}

export interface Annotation {
  x: number
  y: number
  label: string
  type?: 'box' | 'text'
}

// Contract types
export interface Contract {
  id: string
  projectId: string
  terms: Record<string, any> // JSON contract terms
  status: ContractStatus
  signatures: Signature[]
  escrowAccountId: string | null
}

export type ContractStatus = 'draft' | 'sent' | 'signed' | 'active' | 'closed'

export interface Signature {
  userId: string
  method: 'otp' | 'draw' | 'type'
  timestamp: Date | string
  hash: string
}

// Invoice types
export interface Invoice {
  id: string
  projectId: string
  milestoneId: string | null
  amount: number
  tax: number
  status: InvoiceStatus
  pdfUrl: string
  issuedAt: Date | string
}

export type InvoiceStatus = 'issued' | 'paid' | 'overdue' | 'refunded' | 'cancelled'

// Component Prop Types - Based on gr8-component-spec components

// NavBar component
export interface NavBarProps {
  logo?: string | React.ReactNode
  links: Array<{label: string, href: string, ariaLabel?: string}>
  primaryCTA: {label: string, href: string}
  userMenu?: {userId?: string, avatar?: string}
  compact?: boolean
}

// Hero component
export interface HeroProps {
  eyebrow: string
  headline: string
  subheadline: string
  primaryCTA: {label: string, href: string}
  secondaryCTA?: {label: string, href: string}
  stats: Array<{label: string, value: string}>
  visual?: {
    type: 'image' | 'video' | 'component'
    src?: string
    alt?: string
  }
}

// ProductHub component
export interface ProductHubProps {
  products?: ProductCardData[]
  columns?: number
  filterOptions?: Array<{label: string, value: string}>
}

export interface ProductCardData {
  id: string
  name: string
  tagline: string
  description: string
  icon: string | React.ComponentType<{className?: string}>
  href: string
  gradient: string
  features: string[]
  badge?: string | null
  verified?: boolean
}

// ProductCard component
export interface ProductCardProps {
  data: ProductCardData
  onPrimaryClick?: (product: ProductCardData) => void
  onSecondaryClick?: (product: ProductCardData) => void
}

// HowItWorks component
export interface HowItWorksProps {
  steps: Array<{
    stepNumber: number
    title: string
    text: string
    bullets?: string[]
  }>
}

// FeaturesGrid component
export interface FeaturesGridProps {
  features: Array<{
    title: string
    description: string
    icon: string | React.ReactNode
    highlight?: boolean
  }>
  columns?: number
}

// Testimonials component
export interface TestimonialsProps {
  testimonials: Array<{
    quote: string
    name: string
    role: string
    org: string
    logo?: string
    outcomeMetric?: string
  }>
  carousel?: boolean
}

// ScreenshotsShowcase component
export interface ScreenshotsShowcaseProps {
  images: Array<{
    src: string
    alt: string
    hotspots?: Array<{x: number, y: number, label: string}>
  }>
  primaryImage?: number
  lightbox?: boolean
}

// PricingCard component
export interface PricingCardProps {
  plans: Array<{
    id: string
    name: string
    price: {
      monthly: number
      yearly?: number
    }
    features: string[]
    badge?: string
    cta: {label: string, href: string}
    highlight?: boolean
  }>
}

// CTASection component
export interface CTASectionProps {
  headline: string
  subheadline: string
  primaryCTA: {label: string, href: string}
  secondaryCTA?: {label: string, href: string}
}

// Footer component
export interface FooterProps {
  linkColumns: Array<{
    title: string
    links: Array<{label: string, href: string}>
  }>
  copyrightText: string
  trustBadges: Array<string | React.ReactNode>
}

// ProjectStartWizard component
export interface ProjectStartWizardProps {
  initialData?: Partial<Project>
  onSaveDraft?: (data: Partial<Project>) => void
  onComplete?: (project: Project) => void
}

// ContractModal component
export interface ContractModalProps {
  contractDraft: Contract
  onSign?: (signature: Signature) => void
  onRequestChanges?: () => void
  onDownload?: () => void
}

// DashboardShell component
export interface DashboardShellProps {
  user: {id: string, name: string, role: string, avatar?: string}
  workspace: {id: string, name: string}
  notifications?: Array<{id: string, title: string, read: boolean}>
  projectsSummary?: Array<{
    id: string
    title: string
    status: ProjectStatus
    progress: number
  }>
}

// EvidenceViewer component
export interface EvidenceViewerProps {
  items: Array<{
    id: string
    type: Evidence['type']
    src: string
    meta?: Record<string, any>
  }>
  selectedId: string
  onAnnotate?: (annotation: Annotation) => void
  onApprove?: (itemId: string) => void
}

// DisputeConsole component
export interface DisputeConsoleProps {
  cases: Array<{
    id: string
    title: string
    priority: 'low' | 'medium' | 'high' | 'urgent'
    slaRemaining: string
    status: string
  }>
  onResolve?: (caseId: string, resolution: any) => void
}

// User types
export interface User {
  id: string
  name: string
  email: string
  role: 'client' | 'contractor' | 'arbitrator' | 'admin'
  avatar?: string
  company?: string
  verified?: boolean
}

// Integration types
export interface NilipeEndpoints {
  createContract: { method: 'POST', path: '/api/nilipe/contracts' }
  fundEscrow: { method: 'POST', path: '/api/nilipe/escrow/fund' }
  submitMilestone: { method: 'POST', path: '/api/nilipe/milestones/submit' }
  approveMilestone: { method: 'POST', path: '/api/nilipe/milestones/approve' }
  openDispute: { method: 'POST', path: '/api/nilipe/disputes' }
}

export interface PaymentProvider {
  name: string
  config: Record<string, any>
  webhookUrl: string
}

// Motion variants type
export type MotionVariantName = 'fadeUp' | 'scaleIn' | 'hoverLift'
