export type UIEvent =
  | { event: 'ui.section.view', section: string }
  | { event: 'cta.click', ctaId: string, section?: string }
  | { event: 'contract.create', templateId: string, userId?: string }

export function track(evt: UIEvent) {
  // Placeholder analytics hook – replace with SDK integration when ready.
  if (process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.log('TRACK', evt)
  }
}

