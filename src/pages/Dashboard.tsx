import { useApplications } from '@/hooks/useApplications'
import { computeDashboardStats } from '@/lib/stats'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FunnelChart } from '@/components/charts/FunnelChart'

export default function Dashboard() {
  const { applications } = useApplications()
  const stats = computeDashboardStats(applications, [])

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">仪表盘</h1>
        <p className="text-sm text-muted-foreground mt-1">
          共 {stats.totalApps} 个岗位，{stats.interviewing} 个面试中
          {stats.offers > 0 && <span>，{stats.offers} 个 Offer</span>}
        </p>
      </div>

      {/* Key stats — editorial, not card grid */}
      <div className="flex items-baseline gap-8">
        <div>
          <p className="text-4xl font-semibold tabular-nums tracking-tight">{stats.totalApps}</p>
          <p className="text-sm text-muted-foreground mt-1">总岗位</p>
        </div>
        <div>
          <p className="text-4xl font-semibold tabular-nums tracking-tight">{stats.submitted}</p>
          <p className="text-sm text-muted-foreground mt-1">已投递</p>
        </div>
        <div>
          <p className="text-4xl font-semibold tabular-nums tracking-tight">{stats.interviewing}</p>
          <p className="text-sm text-muted-foreground mt-1">面试中</p>
        </div>
        <div>
          <p className="text-4xl font-semibold tabular-nums tracking-tight">{stats.offers}</p>
          <p className="text-sm text-muted-foreground mt-1">Offer</p>
        </div>
        <div>
          <p className="text-4xl font-semibold tabular-nums tracking-tight">{stats.pending}</p>
          <p className="text-sm text-muted-foreground mt-1">待跟进</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Funnel */}
        <Card className="col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">投递漏斗</CardTitle>
          </CardHeader>
          <CardContent>
            <FunnelChart data={stats.funnel} />
          </CardContent>
        </Card>

        {/* Learning summary */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">学习进度</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-semibold tabular-nums tracking-tight">{stats.learningRate}%</p>
            <p className="text-sm text-muted-foreground mt-1">
              {stats.completedLearning} / {stats.totalLearning} 已完成
            </p>
            <div className="mt-3 w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-foreground/20 rounded-full transition-all" style={{ width: `${stats.learningRate}%` }} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today Todos */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">今日待办</CardTitle>
        </CardHeader>
        <CardContent>
          {stats.todayTodos.length === 0 ? (
            <p className="text-sm text-muted-foreground">暂无待办事项</p>
          ) : (
            <ul className="divide-y divide-border/50 -my-1">
              {stats.todayTodos.map((todo, i) => (
                <li key={i} className="py-2 text-sm flex items-center gap-3">
                  <span className={`shrink-0 w-1.5 h-1.5 rounded-full ${
                    todo.type === 'learning_deadline' ? 'bg-amber-400' :
                    todo.type === 'follow_up' ? 'bg-sky-400' : 'bg-violet-400'
                  }`} />
                  <span className="text-muted-foreground mr-1 text-xs min-w-10">
                    {todo.type === 'learning_deadline' ? '学习' : todo.type === 'follow_up' ? '跟进' : '面试'}
                  </span>
                  {todo.title}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
