import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { LearningProvider } from '@/contexts/LearningContext'
import { InterviewsProvider } from '@/contexts/InterviewsContext'
import Learning from './Learning'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MemoryRouter>
    <LearningProvider>
      <InterviewsProvider>{children}</InterviewsProvider>
    </LearningProvider>
  </MemoryRouter>
)

describe('Learning page', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders page title', () => {
    render(<Learning />, { wrapper })
    expect(screen.getByText('学习进度管理')).toBeInTheDocument()
  })

  it('shows empty state', () => {
    render(<Learning />, { wrapper })
    expect(screen.getByText(/暂无学习任务/)).toBeInTheDocument()
  })

  it('shows add button', () => {
    render(<Learning />, { wrapper })
    expect(screen.getByText('新增任务')).toBeInTheDocument()
  })
})
