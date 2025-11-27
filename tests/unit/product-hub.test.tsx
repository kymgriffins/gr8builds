import { render, screen, fireEvent } from "@testing-library/react"
import { axe } from "jest-axe"
import productHubData from "@/data/sample/product-hub.json"
import type { ProductHubProps } from "@/lib/types"
import { ProductHub } from "@/components/sections/product-hub"

jest.mock('@/lib/analytics', () => ({
  track: jest.fn()
}))

const { track } = jest.requireMock('@/lib/analytics')
const productCards = productHubData as ProductHubProps["cards"]

beforeEach(() => {
  track.mockClear()
})

describe('ProductHub component', () => {
  it('renders cards and mini dashboards', async () => {
    const { container } = render(<ProductHub cards={productCards} />)
    expect(screen.getByText(/Design & Build Control Tower/i)).toBeInTheDocument()
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('tracks CTA clicks', () => {
    render(<ProductHub cards={productCards} />)
    fireEvent.click(screen.getByText(/Open Project Hub/i))
    expect(track).toHaveBeenCalled()
  })
})

