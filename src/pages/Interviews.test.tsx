import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { InterviewsProvider } from '@/contexts/InterviewsContext'
import { ApplicationsProvider } from '@/contexts/ApplicationsContext'
import { LearningProvider } from '@/contexts/LearningContext'
import Interviews from './Interviews'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MemoryRouter>
    <ApplicationsProvider>
      <LearningProvider>
        <InterviewsProvider>{children}</InterviewsProvider>
      </LearningProvider>
    </ApplicationsProvider>
  </MemoryRouter>
)

describe('Interviews page', () => {
  beforeEach(() => { localStorage.clear() })

  it('renders page title', () => {
    render(<Interviews />, { wrapper })
    expect(screen.getByText('面试复盘管理')).toBeInTheDocument()
  })

  it('shows empty state', () => {
    render(<Interviews />, { wrapper })
    expect(screen.getByText(/暂无面试记录/)).toBeInTheDocument()
  })

  it('shows add button', () => {
    render(<Interviews />, { wrapper })
    expect(screen.getByText('新增面试')).toBeInTheDocument()
  })
})
