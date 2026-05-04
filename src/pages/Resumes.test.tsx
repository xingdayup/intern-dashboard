import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ResumesProvider } from '@/contexts/ResumesContext'
import { ApplicationsProvider } from '@/contexts/ApplicationsContext'
import Resumes from './Resumes'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MemoryRouter>
    <ApplicationsProvider>
      <ResumesProvider>{children}</ResumesProvider>
    </ApplicationsProvider>
  </MemoryRouter>
)

describe('Resumes page', () => {
  beforeEach(() => { localStorage.clear() })

  it('renders page title', () => {
    render(<Resumes />, { wrapper })
    expect(screen.getByText('简历版本管理')).toBeInTheDocument()
  })

  it('shows empty state', () => {
    render(<Resumes />, { wrapper })
    expect(screen.getByText(/暂无简历/)).toBeInTheDocument()
  })

  it('shows add button', () => {
    render(<Resumes />, { wrapper })
    expect(screen.getByText('新增简历')).toBeInTheDocument()
  })
})
