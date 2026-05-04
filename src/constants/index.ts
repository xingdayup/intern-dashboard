import type { ApplicationStatus, Channel } from '@/types/application'
import type { Priority, Direction } from '@/types/common'

export const STATUS_OPTIONS: { value: ApplicationStatus; label: string }[] = [
  { value: '收藏', label: '收藏' },
  { value: '待投递', label: '待投递' },
  { value: '已投递', label: '已投递' },
  { value: '笔试', label: '笔试' },
  { value: '一面', label: '一面' },
  { value: '二面', label: '二面' },
  { value: 'HR面', label: 'HR面' },
  { value: 'Offer', label: 'Offer' },
  { value: '拒绝', label: '拒绝' },
  { value: '无反馈', label: '无反馈' },
  { value: '放弃', label: '放弃' },
]

export const PRIORITY_OPTIONS: { value: Priority; label: string }[] = [
  { value: '高', label: '高' },
  { value: '中', label: '中' },
  { value: '低', label: '低' },
]

export const DIRECTION_OPTIONS: { value: Direction; label: string }[] = [
  { value: '算法', label: '算法' },
  { value: '后端', label: '后端' },
  { value: '开发', label: '开发' },
  { value: '数据', label: '数据' },
  { value: '前端', label: '前端' },
  { value: '其他', label: '其他' },
]

import type { LearningStatus, LearningCategory } from '@/types/learning'
import type { InterviewRound, InterviewFormat, InterviewResult } from '@/types/interview'

export const LEARNING_STATUS_OPTIONS: { value: LearningStatus; label: string }[] = [
  { value: '未开始', label: '未开始' },
  { value: '进行中', label: '进行中' },
  { value: '已完成', label: '已完成' },
  { value: '暂停', label: '暂停' },
  { value: '需复习', label: '需复习' },
]

export const LEARNING_CATEGORY_OPTIONS: { value: LearningCategory; label: string }[] = [
  { value: '算法', label: '算法' },
  { value: '编程语言', label: '编程语言' },
  { value: 'AI基础', label: 'AI基础' },
  { value: 'AI工程', label: 'AI工程' },
  { value: '项目复盘', label: '项目复盘' },
  { value: '简历优化', label: '简历优化' },
  { value: '面试表达', label: '面试表达' },
]

export const INTERVIEW_ROUND_OPTIONS: { value: InterviewRound; label: string }[] = [
  { value: '一面', label: '一面' },
  { value: '二面', label: '二面' },
  { value: 'HR面', label: 'HR面' },
  { value: '主管面', label: '主管面' },
]

export const INTERVIEW_FORMAT_OPTIONS: { value: InterviewFormat; label: string }[] = [
  { value: '电话', label: '电话' },
  { value: '视频', label: '视频' },
  { value: '现场', label: '现场' },
]

export const INTERVIEW_RESULT_OPTIONS: { value: InterviewResult; label: string }[] = [
  { value: '通过', label: '通过' },
  { value: '未通过', label: '未通过' },
  { value: '等待中', label: '等待中' },
]

export const CHANNEL_OPTIONS: { value: Channel; label: string }[] = [
  { value: '官网', label: '官网' },
  { value: '内推', label: '内推' },
  { value: 'Boss', label: 'Boss' },
  { value: '牛客', label: '牛客' },
  { value: '猎头', label: '猎头' },
  { value: '朋友', label: '朋友' },
  { value: '其他', label: '其他' },
]
