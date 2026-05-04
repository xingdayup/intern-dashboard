export type InterviewRound = '一面' | '二面' | 'HR面' | '主管面'
export type InterviewFormat = '电话' | '视频' | '现场'
export type InterviewResult = '通过' | '未通过' | '等待中'

export interface Interview {
  id: string
  applicationId: string
  round: InterviewRound
  time: string
  format: InterviewFormat
  interviewerRole: string
  questions: string
  performance: string
  weaknesses: string
  summary: string
  relatedLearningIds: string[]
  result: InterviewResult
  createdAt: string
  updatedAt: string
}
