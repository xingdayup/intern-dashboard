import type { Priority, Direction } from './common'

export type ApplicationStatus =
  | '收藏'
  | '待投递'
  | '已投递'
  | '笔试'
  | '一面'
  | '二面'
  | 'HR面'
  | 'Offer'
  | '拒绝'
  | '无反馈'
  | '放弃'

export type Channel = '官网' | '内推' | 'Boss' | '牛客' | '猎头' | '朋友' | '其他'

export interface Application {
  id: string
  company: string
  position: string
  direction: Direction
  city: string
  status: ApplicationStatus
  priority: Priority
  channel: Channel
  referrer: string
  jdLink: string
  jdText: string
  submitDate: string
  resumeVersionId: string
  nextAction: string
  followUpDate: string
  notes: string
  createdAt: string
  updatedAt: string
}

export type ApplicationFormData = Omit<Application, 'id' | 'createdAt' | 'updatedAt'>
