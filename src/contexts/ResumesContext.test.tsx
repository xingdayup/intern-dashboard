import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { ResumesProvider } from './ResumesContext'
import { useResumes } from '@/hooks/useResumes'
import { KEYS } from '@/storage/keys'
import type { Resume } from '@/types/resume'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ResumesProvider>{children}</ResumesProvider>
)

function makeResume(overrides: Partial<Resume> = {}): Resume {
  return {
    id: 'resume_1', name: '算法岗 v1', direction: '算法',
    filePath: '', updatedDate: '2026-05-04', mainProjects: [],
    description: '', isMain: false,
    ...overrides,
  }
}

describe('ResumesContext', () => {
  beforeEach(() => { localStorage.clear() })

  it('initializes with empty resumes', () => {
    const { result } = renderHook(() => useResumes(), { wrapper })
    expect(result.current.resumes).toEqual([])
  })

  it('loads existing data from localStorage', () => {
    const existing = [makeResume()]
    localStorage.setItem(KEYS.resumes, JSON.stringify(existing))
    const { result } = renderHook(() => useResumes(), { wrapper })
    expect(result.current.resumes).toEqual(existing)
  })

  it('addResume creates and persists', () => {
    const { result } = renderHook(() => useResumes(), { wrapper })
    act(() => {
      result.current.addResume({
        name: 'Agent v1', direction: '开发', filePath: '', updatedDate: '',
        mainProjects: [], description: '', isMain: false,
      })
    })
    expect(result.current.resumes).toHaveLength(1)
    expect(result.current.resumes[0].id).toMatch(/^resume_/)
    expect(JSON.parse(localStorage.getItem(KEYS.resumes)!).length).toBe(1)
  })

  it('updateResume modifies a resume', () => {
    const existing = makeResume({ id: 'resume_1', name: 'Old' })
    localStorage.setItem(KEYS.resumes, JSON.stringify([existing]))
    const { result } = renderHook(() => useResumes(), { wrapper })
    act(() => { result.current.updateResume({ ...existing, name: 'New' }) })
    expect(result.current.resumes[0].name).toBe('New')
  })

  it('deleteResume removes a resume', () => {
    localStorage.setItem(KEYS.resumes, JSON.stringify([makeResume({ id: 'r1' }), makeResume({ id: 'r2' })]))
    const { result } = renderHook(() => useResumes(), { wrapper })
    act(() => { result.current.deleteResume('r1') })
    expect(result.current.resumes).toHaveLength(1)
  })

  it('setMain marks a resume as main and unmarks others', () => {
    localStorage.setItem(KEYS.resumes, JSON.stringify([
      makeResume({ id: 'r1', isMain: true }), makeResume({ id: 'r2', isMain: false }),
    ]))
    const { result } = renderHook(() => useResumes(), { wrapper })
    act(() => { result.current.setMain('r2') })
    const r1 = result.current.resumes.find((r) => r.id === 'r1')!
    const r2 = result.current.resumes.find((r) => r.id === 'r2')!
    expect(r1.isMain).toBe(false)
    expect(r2.isMain).toBe(true)
  })
})
