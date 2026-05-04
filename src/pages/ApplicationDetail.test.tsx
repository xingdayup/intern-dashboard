import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ApplicationDetail } from './ApplicationDetail'
import type { Application } from '@/types/application'

const mockApp: Application = {
  id: 'app_1',
  company: '阿里',
  position: 'AI 研发实习生',
  direction: '开发',
  city: '杭州',
  status: '一面',
  priority: '高',
  channel: '内推',
  referrer: '张三',
  jdLink: 'https://example.com/jd',
  jdText: '',
  submitDate: '2026-05-01',
  resumeVersionId: 'resume_1',
  nextAction: '准备项目复盘',
  followUpDate: '2026-05-06',
  notes: '重点关注 Agent 落地能力',
  createdAt: '2026-05-04',
  updatedAt: '2026-05-04',
}

describe('ApplicationDetail', () => {
  it('renders basic info when open', () => {
    render(
      <ApplicationDetail
        application={mockApp}
        open={true}
        onClose={() => {}}
      />
    )
    expect(screen.getByText('阿里')).toBeInTheDocument()
    expect(screen.getByText('AI 研发实习生')).toBeInTheDocument()
    expect(screen.getByText('开发')).toBeInTheDocument()
    expect(screen.getByText('杭州')).toBeInTheDocument()
  })

  it('renders notes', () => {
    render(
      <ApplicationDetail
        application={mockApp}
        open={true}
        onClose={() => {}}
      />
    )
    expect(screen.getByText('重点关注 Agent 落地能力')).toBeInTheDocument()
  })

  it('renders next action', () => {
    render(
      <ApplicationDetail
        application={mockApp}
        open={true}
        onClose={() => {}}
      />
    )
    expect(screen.getByText('准备项目复盘')).toBeInTheDocument()
  })
})
