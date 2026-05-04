import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ApplicationsProvider } from '@/contexts/ApplicationsContext'
import Dashboard from './Dashboard'
import { KEYS } from '@/storage/keys'
import type { Application } from '@/types/application'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MemoryRouter>
    <ApplicationsProvider>{children}</ApplicationsProvider>
  </MemoryRouter>
)

function makeApp(overrides: Partial<Application> = {}): Application {
  return {
    id: 'app_1', company: 'TestCo', position: 'Engineer', direction: '算法',
    city: '杭州', status: '待投递', priority: '高', channel: '官网',
    referrer: '', jdLink: '', jdText: '', submitDate: '', resumeVersionId: '',
    nextAction: '', followUpDate: '', notes: '',
    createdAt: '2026-05-04', updatedAt: '2026-05-04',
    ...overrides,
  }
}

describe('Dashboard page', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders page title', () => {
    render(<Dashboard />, { wrapper })
    expect(screen.getByText('仪表盘')).toBeInTheDocument()
  })

  it('renders all 5 stat card labels', () => {
    render(<Dashboard />, { wrapper })
    expect(screen.getByText('总岗位')).toBeInTheDocument()
    expect(screen.getByText('已投递')).toBeInTheDocument()
    expect(screen.getByText('面试中')).toBeInTheDocument()
    expect(screen.getByText('Offer')).toBeInTheDocument()
    expect(screen.getByText('待跟进')).toBeInTheDocument()
  })

  it('renders funnel chart section', () => {
    render(<Dashboard />, { wrapper })
    expect(screen.getByText('投递漏斗')).toBeInTheDocument()
  })

  it('updates stats from application data', () => {
    const apps = [
      makeApp({ id: '1', status: 'Offer' }),
      makeApp({ id: '2', status: 'Offer' }),
    ]
    localStorage.setItem(KEYS.applications, JSON.stringify(apps))

    render(<Dashboard />, { wrapper })

    // Two offers - should appear in the Offer card
    const twos = screen.getAllByText('2')
    expect(twos.length).toBeGreaterThanOrEqual(1) // total=2 and offer=2
  })
})
