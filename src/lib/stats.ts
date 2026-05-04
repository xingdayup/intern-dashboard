import type { Application } from '@/types/application'
import type { LearningTask } from '@/types/learning'

const FUNNEL_ORDER = ['收藏', '待投递', '已投递', '笔试', '一面', '二面', 'HR面', 'Offer'] as const
const INTERVIEWING_STATUSES = ['笔试', '一面', '二面', 'HR面']

export type TodayTodo = {
  type: 'learning_deadline' | 'follow_up' | 'interview_prep'
  title: string
  sourceId: string
}

export function computeDashboardStats(applications: Application[], learningTasks: LearningTask[]) {
  const today = new Date().toISOString().slice(0, 10)

  const totalApps = applications.length
  const submitted = applications.filter((a) => a.status !== '收藏' && a.status !== '待投递').length
  const interviewing = applications.filter((a) => INTERVIEWING_STATUSES.includes(a.status)).length
  const offers = applications.filter((a) => a.status === 'Offer').length
  const pending = applications.filter(
    (a) => (a.followUpDate && a.followUpDate <= today) || Boolean(a.nextAction)
  ).length

  const totalLearning = learningTasks.length
  const completedLearning = learningTasks.filter((t) => t.status === '已完成').length
  const learningRate = totalLearning === 0 ? 0 : Math.round((completedLearning / totalLearning) * 100)

  const funnel = FUNNEL_ORDER.map((label) => ({
    label,
    count: applications.filter((a) => a.status === label).length,
  }))

  // Today todos
  const todayTodos: TodayTodo[] = [
    ...learningTasks
      .filter((t) => t.dueDate && t.dueDate <= today && t.status !== '已完成')
      .map((t) => ({ type: 'learning_deadline' as const, title: `[学习] ${t.title}`, sourceId: t.id })),
    ...applications
      .filter((a) => (a.followUpDate && a.followUpDate <= today) || Boolean(a.nextAction))
      .map((a) => ({ type: 'follow_up' as const, title: `[跟进] ${a.company} — ${a.position}`, sourceId: a.id })),
    ...applications
      .filter((a) => INTERVIEWING_STATUSES.includes(a.status))
      .map((a) => ({ type: 'interview_prep' as const, title: `[面试] ${a.company} — ${a.position} (${a.status})`, sourceId: a.id })),
  ]

  return { totalApps, submitted, interviewing, offers, pending, totalLearning, completedLearning, learningRate, funnel, todayTodos }
}
