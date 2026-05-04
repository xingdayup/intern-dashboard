import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { LearningProvider } from './LearningContext'
import { useLearning } from '@/hooks/useLearning'
import { KEYS } from '@/storage/keys'
import type { LearningTask } from '@/types/learning'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <LearningProvider>{children}</LearningProvider>
)

function makeTask(overrides: Partial<LearningTask> = {}): LearningTask {
  return {
    id: 'learn_1', title: 'Test Task', category: '算法', priority: '高',
    status: '未开始', progress: 0, startDate: '', dueDate: '', finishDate: '',
    relatedApplicationIds: [], resourceLink: '', notes: '', output: '',
    reviewCount: 0, createdAt: '2026-05-04', updatedAt: '2026-05-04',
    ...overrides,
  }
}

describe('LearningContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('initializes with empty tasks', () => {
    const { result } = renderHook(() => useLearning(), { wrapper })
    expect(result.current.tasks).toEqual([])
    expect(result.current.loading).toBe(false)
  })

  it('loads existing data from localStorage', () => {
    const existing = [makeTask()]
    localStorage.setItem(KEYS.learning, JSON.stringify(existing))
    const { result } = renderHook(() => useLearning(), { wrapper })
    expect(result.current.tasks).toEqual(existing)
  })

  it('addTask creates a task and persists', () => {
    const { result } = renderHook(() => useLearning(), { wrapper })
    act(() => {
      result.current.addTask({
        title: 'Go goroutine', category: '编程语言', priority: '高',
        status: '未开始', progress: 0, startDate: '', dueDate: '', finishDate: '',
        relatedApplicationIds: [], resourceLink: '', notes: '', output: '', reviewCount: 0,
      })
    })
    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].id).toMatch(/^learn_/)
    const stored = JSON.parse(localStorage.getItem(KEYS.learning)!)
    expect(stored).toHaveLength(1)
  })

  it('updateTask modifies a task', () => {
    const existing = makeTask({ id: 'learn_1', title: 'Old' })
    localStorage.setItem(KEYS.learning, JSON.stringify([existing]))
    const { result } = renderHook(() => useLearning(), { wrapper })
    act(() => {
      result.current.updateTask({ ...existing, title: 'New', progress: 60 })
    })
    expect(result.current.tasks[0].title).toBe('New')
    expect(result.current.tasks[0].progress).toBe(60)
  })

  it('deleteTask removes a task', () => {
    const existing = [makeTask({ id: 'learn_1' }), makeTask({ id: 'learn_2' })]
    localStorage.setItem(KEYS.learning, JSON.stringify(existing))
    const { result } = renderHook(() => useLearning(), { wrapper })
    act(() => { result.current.deleteTask('learn_1') })
    expect(result.current.tasks).toHaveLength(1)
  })
})
