import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ApplicationsProvider } from '@/contexts/ApplicationsContext'
import { LearningProvider } from '@/contexts/LearningContext'
import { ResumesProvider } from '@/contexts/ResumesContext'
import { InterviewsProvider } from '@/contexts/InterviewsContext'
import Settings from './Settings'

const wrapper = ({ children }: { children: React.ReactNode }) => (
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

describe('Settings page', () => {
  beforeEach(() => { localStorage.clear() })

  it('renders page title', () => {
    render(<Settings />, { wrapper })
    expect(screen.getByText('设置与数据导出')).toBeInTheDocument()
  })

  it('shows export JSON button', () => {
    render(<Settings />, { wrapper })
    expect(screen.getByText('导出全部数据 (JSON)')).toBeInTheDocument()
  })

  it('shows export CSV buttons', () => {
    render(<Settings />, { wrapper })
    expect(screen.getByText('导出岗位表 (CSV)')).toBeInTheDocument()
    expect(screen.getByText('导出学习表 (CSV)')).toBeInTheDocument()
  })

  it('shows import JSON button', () => {
    render(<Settings />, { wrapper })
    expect(screen.getByText(/导入 JSON/)).toBeInTheDocument()
  })

  it('shows clear all data button', () => {
    render(<Settings />, { wrapper })
    expect(screen.getByText('清空所有数据')).toBeInTheDocument()
  })
})
