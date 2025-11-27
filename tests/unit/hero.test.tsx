import { render, screen, fireEvent } from "@testing-library/react"
import { axe } from "jest-axe"
import heroData from "@/data/sample/hero.json"
import { Hero } from "@/components/sections/hero"
import type { HeroProps } from "@/lib/types"

jest.mock('@/lib/analytics', () => ({
  track: jest.fn()
}))

const heroProps = heroData as HeroProps
const { track } = jest.requireMock('@/lib/analytics')

beforeEach(() => {
  track.mockClear()
})

describe('Hero component', () => {
  it('renders stats and ecosystem cards', async () => {
    const { container } = render(<Hero {...heroProps} />)
    expect(screen.getByText(heroProps.headline)).toBeInTheDocument()
    expect(screen.getByText(heroProps.stats[0].value)).toBeInTheDocument()
    expect(screen.getByText(heroProps.palette[0].preview.heading)).toBeInTheDocument()
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('fires CTA analytics events', () => {
    render(<Hero {...heroProps} />)
    fireEvent.click(screen.getByText(heroProps.primaryCTA.label))
    expect(track).toHaveBeenCalledWith({ event: 'cta.click', ctaId: heroProps.primaryCTA.id, section: 'hero' })
  })
})

