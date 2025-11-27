import type { ReactNode } from "react"

export type ID = string

export type AppKey = 'construction' | 'trading' | 'payments' | 'mentors'

export interface CTA {
  id: ID
  label: string
  href: string
  variant?: 'primary' | 'secondary' | 'ghost'
  analyticsId?: string
  icon?: ReactNode
}

export interface Stat {
  label: string
  value: string
  helper?: string
}

export interface MiniDashboardMetric {
  id: ID
  label: string
  value: string
  delta?: string
  trend?: 'up' | 'down' | 'flat'
}

export interface MiniDashboardTimelinePoint {
  id: ID
  label: string
  value: string
  status: 'complete' | 'current' | 'upcoming'
}

export interface MiniDashboardAction {
  id: ID
  label: string
  href: string
}

export interface MiniDashboard {
  metrics: MiniDashboardMetric[]
  timeline?: MiniDashboardTimelinePoint[]
  actions?: MiniDashboardAction[]
  emphasis?: string
}

export interface AppModule {
  id: ID
  key: AppKey
  title: string
  description: string
  route: string
  miniDashboard: MiniDashboard
}

export interface MentorProgram {
  id: ID
  title: string
  seats: number
  progress: number
  leadMentor: { id: ID, name: string, avatar?: string, bio?: string }
  topics: string[]
}

export interface EscrowTemplate {
  id: ID
  name: string
  description: string
  milestones: Array<{ id: ID, title: string, amountUsd: number, dueDate?: string }>
  disputeWindowHours?: number
  autoRelease?: boolean
  sampleContractJSON?: Record<string, unknown>
}

export interface SignalFeedItem {
  id: ID
  createdAt: string
  symbol: string
  direction: 'long' | 'short' | 'flat'
  confidence: number
  source: 'mentor' | 'ai' | 'participant'
  tags?: string[]
  note?: string
}

export interface ProductHubCard {
  id: ID
  title: string
  summary: string
  metrics: MiniDashboardMetric[]
  cta: CTA
  type: AppKey
  statusChip?: string
  badge?: string
  miniDashboard?: MiniDashboard
}

export interface HeroPaletteOption {
  key: AppKey
  label: string
  description: string
  metrics: MiniDashboardMetric[]
  preview: {
    heading: string
    summary: string
    highlights: string[]
  }
}

// Hero component
export interface HeroProps {
  eyebrow: string
  headline: string
  subheadline: string
  primaryCTA: CTA
  secondaryCTA?: CTA
  stats: Stat[]
  palette: HeroPaletteOption[]
}

// Product hub
export interface ProductHubProps {
  eyebrow?: string
  heading?: string
  copy?: string
  cards: ProductHubCard[]
  analyticsSectionId?: string
}

// Legacy + additional types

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
  terms: Record<string, any>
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

// Component Prop Types - existing sections
export interface NavBarProps {
  logo?: string | ReactNode
  links: Array<{ label: string, href: string, ariaLabel?: string }>
  primaryCTA: { label: string, href: string }
  userMenu?: { userId?: string, avatar?: string }
  compact?: boolean
}

export interface HowItWorksProps {
  steps: Array<{
    stepNumber: number
    title: string
    text: string
    bullets?: string[]
  }>
}

export interface FeaturesGridProps {
  features: Array<{
    title: string
    description: string
    icon: string | ReactNode
    highlight?: boolean
  }>
  columns?: number
}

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

export interface ScreenshotsShowcaseProps {
  images: Array<{
    src: string
    alt: string
    hotspots?: Array<{ x: number, y: number, label: string }>
  }>
  primaryImage?: number
  lightbox?: boolean
}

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
    cta: { label: string, href: string }
    highlight?: boolean
  }>
}

export interface CTASectionProps {
  headline: string
  subheadline: string
  primaryCTA: { label: string, href: string }
  secondaryCTA?: { label: string, href: string }
}

export interface ProductCardData {
  name: string
  tagline: string
  description: string
  features: string[]
  gradient: string
  icon: string | React.ComponentType<{ className?: string }>
  badge?: string
  verified?: boolean
  href: string
}

export interface ProductCardProps {
  data: ProductCardData
  onPrimaryClick?: (data: ProductCardData) => void
  onSecondaryClick?: (data: ProductCardData) => void
}

export interface FooterProps {
  linkColumns: Array<{
    title: string
    links: Array<{ label: string, href: string }>
  }>
  copyrightText: string
  trustBadges: Array<string | ReactNode>
}

export interface ProjectStartWizardProps {
  initialData?: Partial<Project>
  onSaveDraft?: (data: Partial<Project>) => void
  onComplete?: (project: Project) => void
}

export interface ContractModalProps {
  contractDraft: Contract
  onSign?: (signature: Signature) => void
  onRequestChanges?: () => void
  onDownload?: () => void
}

export interface DashboardShellProps {
  user: { id: string, name: string, role: string, avatar?: string }
  workspace: { id: string, name: string }
  notifications?: Array<{ id: string, title: string, read: boolean }>
  projectsSummary?: Array<{
    id: string
    title: string
    status: ProjectStatus
    progress: number
  }>
}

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

export interface User {
  id: string
  name: string
  email: string
  role: 'client' | 'contractor' | 'arbitrator' | 'admin'
  avatar?: string
  company?: string
  verified?: boolean
}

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

export type MotionVariantName = 'fadeUp' | 'scaleIn' | 'hoverLift'
