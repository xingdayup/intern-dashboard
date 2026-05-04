import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { ApplicationsProvider } from './ApplicationsContext'
import { useApplications } from '@/hooks/useApplications'
import { KEYS } from '@/storage/keys'
import type { Application } from '@/types/application'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ApplicationsProvider>{children}</ApplicationsProvider>
)

function makeApp(overrides: Partial<Application> = {}): Application {
  return {
    id: 'app_test-id',
    company: 'TestCo',
    position: 'Test Position',
    direction: '算法',
    city: '杭州',
    status: '待投递',
    priority: '高',
    channel: '官网',
    referrer: '',
    jdLink: '',
    jdText: '',
    submitDate: '',
    resumeVersionId: '',
    nextAction: '',
    followUpDate: '',
    notes: '',
    createdAt: '2026-05-04',
    updatedAt: '2026-05-04',
    ...overrides,
  }
}

describe('ApplicationsContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('initializes with empty applications and loading=false', () => {
    const { result } = renderHook(() => useApplications(), { wrapper })

    expect(result.current.applications).toEqual([])
    expect(result.current.loading).toBe(false)
  })

  it('loads existing data from localStorage on mount', () => {
    const existing = [makeApp()]
    localStorage.setItem(KEYS.applications, JSON.stringify(existing))

    const { result } = renderHook(() => useApplications(), { wrapper })

    expect(result.current.applications).toEqual(existing)
  })

  it('addApplication creates a new application and persists to localStorage', () => {
    const { result } = renderHook(() => useApplications(), { wrapper })

    act(() => {
      result.current.addApplication({
        company: 'NewCo',
        position: 'Engineer',
        direction: '后端',
        city: '北京',
        status: '收藏',
        priority: '中',
        channel: '内推',
        referrer: '',
        jdLink: '',
        jdText: '',
        submitDate: '',
        resumeVersionId: '',
        nextAction: '',
        followUpDate: '',
        notes: '',
      })
    })

    expect(result.current.applications).toHaveLength(1)
    const created = result.current.applications[0]
    expect(created.company).toBe('NewCo')
    expect(created.id).toMatch(/^app_/)
    expect(created.createdAt).toBeTruthy()
    expect(created.updatedAt).toBeTruthy()

    const stored = JSON.parse(localStorage.getItem(KEYS.applications)!)
    expect(stored).toHaveLength(1)
    expect(stored[0].id).toBe(created.id)
  })

  it('updateApplication modifies an existing application', () => {
    const existing = makeApp({ id: 'app_1', company: 'OldCo' })
    localStorage.setItem(KEYS.applications, JSON.stringify([existing]))

    const { result } = renderHook(() => useApplications(), { wrapper })

    act(() => {
      result.current.updateApplication({ ...existing, company: 'NewCo' })
    })

    expect(result.current.applications[0].company).toBe('NewCo')
    const stored = JSON.parse(localStorage.getItem(KEYS.applications)!)
    expect(stored[0].company).toBe('NewCo')
  })

  it('deleteApplication removes an application', () => {
    const existing = [makeApp({ id: 'app_1' }), makeApp({ id: 'app_2' })]
    localStorage.setItem(KEYS.applications, JSON.stringify(existing))

    const { result } = renderHook(() => useApplications(), { wrapper })

    act(() => {
      result.current.deleteApplication('app_1')
    })

    expect(result.current.applications).toHaveLength(1)
    expect(result.current.applications[0].id).toBe('app_2')
    const stored = JSON.parse(localStorage.getItem(KEYS.applications)!)
    expect(stored).toHaveLength(1)
  })
})
