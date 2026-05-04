import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ApplicationsProvider } from '@/contexts/ApplicationsContext'
import { LearningProvider } from '@/contexts/LearningContext'
import { ResumesProvider } from '@/contexts/ResumesContext'
import { InterviewsProvider } from '@/contexts/InterviewsContext'
import Applications from './Applications'

function wrapper({ children }: { children: React.ReactNode }) {
  return (
    <MemoryRouter>
      <ApplicationsProvider>
        <LearningProvider>
          <ResumesProvider>
            <InterviewsProvider>{children}</InterviewsProvider>
          </ResumesProvider>
        </LearningProvider>
      </ApplicationsProvider>
    </MemoryRouter>
  )
}

describe('Applications page', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders the page title', () => {
    render(<Applications />, { wrapper })
    expect(screen.getByText('岗位投递管理')).toBeInTheDocument()
  })

  it('shows empty state when there are no applications', () => {
    render(<Applications />, { wrapper })
    expect(screen.getByText(/暂无岗位/)).toBeInTheDocument()
  })

  it('shows add button', () => {
    render(<Applications />, { wrapper })
    expect(screen.getByText('新增岗位')).toBeInTheDocument()
  })
})
