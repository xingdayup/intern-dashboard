import { describe, it, expect } from 'vitest'
import { computeDashboardStats } from './stats'
import type { Application } from '@/types/application'
import type { LearningTask } from '@/types/learning'

function makeApp(overrides: Partial<Application> = {}): Application {
  return {
    id: 'app_1', company: 'TestCo', position: 'Engineer', direction: '算法',
    city: '杭州', status: '待投递', priority: '高', channel: '官网',
    referrer: '', jdLink: '', jdText: '', submitDate: '',
    resumeVersionId: '', nextAction: '', followUpDate: '', notes: '',
    createdAt: '2026-05-04', updatedAt: '2026-05-04',
    ...overrides,
  }
}

function makeTask(overrides: Partial<LearningTask> = {}): LearningTask {
  return {
    id: 'learn_1', title: 'Test Task', category: '算法', priority: '高',
    status: '未开始', progress: 0, startDate: '', dueDate: '', finishDate: '',
    relatedApplicationIds: [], resourceLink: '', notes: '', output: '',
    reviewCount: 0, createdAt: '2026-05-04', updatedAt: '2026-05-04',
    ...overrides,
  }
}

describe('computeDashboardStats', () => {
  it('returns zeros for empty data', () => {
    const stats = computeDashboardStats([], [])
    expect(stats.totalApps).toBe(0)
    expect(stats.submitted).toBe(0)
    expect(stats.interviewing).toBe(0)
    expect(stats.offers).toBe(0)
    expect(stats.pending).toBe(0)
    expect(stats.totalLearning).toBe(0)
    expect(stats.completedLearning).toBe(0)
    expect(stats.learningRate).toBe(0)
    expect(stats.funnel).toHaveLength(8)
  })

  it('counts total applications', () => {
    const apps = [makeApp(), makeApp({ id: 'app_2' }), makeApp({ id: 'app_3' })]
    const stats = computeDashboardStats(apps, [])
    expect(stats.totalApps).toBe(3)
  })

  it('counts submitted as status not 收藏 or 待投递', () => {
    const apps = [
      makeApp({ id: '1', status: '收藏' }),
      makeApp({ id: '2', status: '待投递' }),
      makeApp({ id: '3', status: '已投递' }),
      makeApp({ id: '4', status: '一面' }),
      makeApp({ id: '5', status: 'Offer' }),
    ]
    const stats = computeDashboardStats(apps, [])
    expect(stats.submitted).toBe(3) // 已投递, 一面, Offer
  })

  it('counts interviewing as 笔试/一面/二面/HR面', () => {
    const apps = [
      makeApp({ id: '1', status: '笔试' }),
      makeApp({ id: '2', status: '一面' }),
      makeApp({ id: '3', status: '二面' }),
      makeApp({ id: '4', status: 'HR面' }),
      makeApp({ id: '5', status: '已投递' }),
      makeApp({ id: '6', status: 'Offer' }),
    ]
    const stats = computeDashboardStats(apps, [])
    expect(stats.interviewing).toBe(4)
  })

  it('counts offers', () => {
    const apps = [makeApp({ id: '1', status: 'Offer' }), makeApp({ id: '2', status: 'Offer' })]
    const stats = computeDashboardStats(apps, [])
    expect(stats.offers).toBe(2)
  })

  it('counts pending as followUpDate <= today or nextAction non-empty', () => {
    const today = new Date().toISOString().slice(0, 10)
    const apps = [
      makeApp({ id: '1', followUpDate: today, nextAction: '' }),
      makeApp({ id: '2', followUpDate: '', nextAction: '准备项目复盘' }),
      makeApp({ id: '3', followUpDate: '2020-01-01', nextAction: '' }),
      makeApp({ id: '4', followUpDate: '', nextAction: '' }),
    ]
    const stats = computeDashboardStats(apps, [])
    expect(stats.pending).toBe(3) // 1 (date=today) + 2 (nextAction) + 3 (past date)
  })

  it('computes learning stats', () => {
    const tasks = [
      makeTask({ id: '1', status: '已完成' }),
      makeTask({ id: '2', status: '已完成' }),
      makeTask({ id: '3', status: '进行中' }),
      makeTask({ id: '4', status: '未开始' }),
    ]
    const stats = computeDashboardStats([], tasks)
    expect(stats.totalLearning).toBe(4)
    expect(stats.completedLearning).toBe(2)
    expect(stats.learningRate).toBe(50)
  })

  it('avoids divide by zero for learning rate', () => {
    const stats = computeDashboardStats([], [])
    expect(stats.learningRate).toBe(0)
  })

  it('builds funnel in correct status order', () => {
    const apps = [
      makeApp({ id: '1', status: '收藏' }),
      makeApp({ id: '2', status: '收藏' }),
      makeApp({ id: '3', status: '待投递' }),
      makeApp({ id: '4', status: '已投递' }),
      makeApp({ id: '5', status: '一面' }),
    ]
    const stats = computeDashboardStats(apps, [])
    expect(stats.funnel).toEqual([
      { label: '收藏', count: 2 },
      { label: '待投递', count: 1 },
      { label: '已投递', count: 1 },
      { label: '笔试', count: 0 },
      { label: '一面', count: 1 },
      { label: '二面', count: 0 },
      { label: 'HR面', count: 0 },
      { label: 'Offer', count: 0 },
    ])
  })
})
