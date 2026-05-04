import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { InterviewsProvider } from './InterviewsContext'
import { useInterviews } from '@/hooks/useInterviews'
import { KEYS } from '@/storage/keys'
import type { Interview } from '@/types/interview'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <InterviewsProvider>{children}</InterviewsProvider>
)

function makeInterview(overrides: Partial<Interview> = {}): Interview {
  return {
    id: 'interview_1', applicationId: 'app_1', round: '一面',
    time: '2026-05-07 15:00', format: '视频', interviewerRole: '技术面试官',
    questions: '', performance: '', weaknesses: '', summary: '',
    relatedLearningIds: [], result: '等待中',
    createdAt: '2026-05-04', updatedAt: '2026-05-04',
    ...overrides,
  }
}

describe('InterviewsContext', () => {
  beforeEach(() => { localStorage.clear() })

  it('initializes empty', () => {
    const { result } = renderHook(() => useInterviews(), { wrapper })
    expect(result.current.interviews).toEqual([])
  })

  it('loads from localStorage', () => {
    const existing = [makeInterview()]
    localStorage.setItem(KEYS.interviews, JSON.stringify(existing))
    const { result } = renderHook(() => useInterviews(), { wrapper })
    expect(result.current.interviews).toEqual(existing)
  })

  it('addInterview creates and persists', () => {
    const { result } = renderHook(() => useInterviews(), { wrapper })
    act(() => {
      result.current.addInterview({
        applicationId: 'app_1', round: '一面', time: '', format: '视频',
        interviewerRole: '', questions: '', performance: '', weaknesses: '',
        summary: '', relatedLearningIds: [], result: '等待中',
      })
    })
    expect(result.current.interviews).toHaveLength(1)
    expect(result.current.interviews[0].id).toMatch(/^interview_/)
    expect(JSON.parse(localStorage.getItem(KEYS.interviews)!).length).toBe(1)
  })

  it('updateInterview modifies', () => {
    localStorage.setItem(KEYS.interviews, JSON.stringify([makeInterview({ id: 'iv1', summary: 'old' })]))
    const { result } = renderHook(() => useInterviews(), { wrapper })
    act(() => { result.current.updateInterview(makeInterview({ id: 'iv1', summary: 'new' })) })
    expect(result.current.interviews[0].summary).toBe('new')
  })

  it('deleteInterview removes', () => {
    localStorage.setItem(KEYS.interviews, JSON.stringify([makeInterview({ id: 'iv1' }), makeInterview({ id: 'iv2' })]))
    const { result } = renderHook(() => useInterviews(), { wrapper })
    act(() => { result.current.deleteInterview('iv1') })
    expect(result.current.interviews).toHaveLength(1)
  })
})
