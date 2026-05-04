import type { Priority } from './common'

export type LearningStatus = '未开始' | '进行中' | '已完成' | '暂停' | '需复习'

export type LearningCategory =
  | '算法' | '编程语言' | 'AI基础' | 'AI工程'
  | '项目复盘' | '简历优化' | '面试表达'

export interface LearningTask {
  id: string
  title: string
  category: LearningCategory
  priority: Priority
  status: LearningStatus
  progress: number
  startDate: string
  dueDate: string
  finishDate: string
  relatedApplicationIds: string[]
  resourceLink: string
  notes: string
  output: string
  reviewCount: number
  createdAt: string
  updatedAt: string
}
