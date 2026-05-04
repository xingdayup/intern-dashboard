import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StatusBadge } from './StatusBadge'

describe('StatusBadge', () => {
  it('renders the status text', () => {
    render(<StatusBadge status="已投递" />)
    expect(screen.getByText('已投递')).toBeInTheDocument()
  })

  it('renders 收藏 status', () => {
    render(<StatusBadge status="收藏" />)
    expect(screen.getByText('收藏')).toBeInTheDocument()
  })

  it('renders Offer status', () => {
    render(<StatusBadge status="Offer" />)
    expect(screen.getByText('Offer')).toBeInTheDocument()
  })

  it('renders 拒绝 status', () => {
    render(<StatusBadge status="拒绝" />)
    expect(screen.getByText('拒绝')).toBeInTheDocument()
  })
})
