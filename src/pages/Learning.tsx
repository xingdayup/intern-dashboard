import { useState } from 'react'
import { Plus, Trash2, Pencil, LayoutList, Columns3 } from 'lucide-react'
import { useLearning } from '@/hooks/useLearning'
import { useInterviews } from '@/hooks/useInterviews'
import { PageShell } from '@/components/layout/PageShell'
import { PriorityBadge } from '@/components/shared/PriorityBadge'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { LEARNING_STATUS_OPTIONS, LEARNING_CATEGORY_OPTIONS, PRIORITY_OPTIONS } from '@/constants'
import type { LearningTask, LearningStatus, LearningCategory } from '@/types/learning'
import type { Priority } from '@/types/common'

type LearningFormData = Omit<LearningTask, 'id' | 'createdAt' | 'updatedAt'>

const emptyForm: LearningFormData = {
  title: '', category: '算法', priority: '中', status: '未开始', progress: 0,
  startDate: '', dueDate: '', finishDate: '', relatedApplicationIds: [],
  resourceLink: '', notes: '', output: '', reviewCount: 0,
}

export default function Learning() {
  const { tasks, addTask, updateTask, deleteTask } = useLearning()
  const { interviews } = useInterviews()

  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState<LearningCategory | 'all'>('all')
  const [filterStatus, setFilterStatus] = useState<LearningStatus | 'all'>('all')
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all')

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<LearningFormData>({ ...emptyForm })

  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table')
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState('')

  const checkDelete = (id: string) => {
    const refs = interviews.filter((iv) => iv.relatedLearningIds.includes(id))
    if (refs.length > 0) {
      setDeleteError(`该学习任务被 ${refs.length} 条面试记录关联，无法删除`)
      return
    }
    setDeleteError('')
    setDeleteTarget(id)
  }

  const filtered = tasks.filter((t) => {
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false
    if (filterCategory !== 'all' && t.category !== filterCategory) return false
    if (filterStatus !== 'all' && t.status !== filterStatus) return false
    if (filterPriority !== 'all' && t.priority !== filterPriority) return false
    return true
  })

  const openNew = () => { setEditingId(null); setForm({ ...emptyForm }); setDialogOpen(true) }
  const openEdit = (t: LearningTask) => {
    setEditingId(t.id)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, createdAt, updatedAt, ...formData } = t
    setForm(formData)
    setDialogOpen(true)
  }

  const handleSubmit = () => {
    if (!form.title.trim()) return
    if (editingId) {
      updateTask({ ...form, id: editingId, createdAt: tasks.find((t) => t.id === editingId)?.createdAt ?? '', updatedAt: '' })
    } else {
      addTask(form)
    }
    setForm({ ...emptyForm }); setEditingId(null); setDialogOpen(false)
  }

  const handleDelete = () => {
    if (deleteTarget) { deleteTask(deleteTarget); setDeleteTarget(null) }
  }

  return (
    <PageShell title="学习进度管理">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Input placeholder="搜索任务..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-48" />
        <Select value={filterCategory} onValueChange={(v) => setFilterCategory(v as LearningCategory | 'all')}>
          <SelectTrigger className="w-28"><SelectValue placeholder="分类" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部分类</SelectItem>
            {LEARNING_CATEGORY_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as LearningStatus | 'all')}>
          <SelectTrigger className="w-28"><SelectValue placeholder="状态" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            {LEARNING_STATUS_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterPriority} onValueChange={(v) => setFilterPriority(v as Priority | 'all')}>
          <SelectTrigger className="w-24"><SelectValue placeholder="优先级" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部优先级</SelectItem>
            {PRIORITY_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <div className="flex items-center gap-1 border rounded-lg p-0.5">
          <Button variant={viewMode === 'table' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('table')}><LayoutList className="h-4 w-4" /></Button>
          <Button variant={viewMode === 'kanban' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('kanban')}><Columns3 className="h-4 w-4" /></Button>
        </div>
        <div className="flex-1" />
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button onClick={openNew}><Plus className="h-4 w-4 mr-1" />新增任务</Button>} />
          <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editingId ? '编辑任务' : '新增任务'}</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <Label>任务名称 *</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="如 Go goroutine 基础" />
              </div>
              <div>
                <Label>分类</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as LearningCategory })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {LEARNING_CATEGORY_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>优先级</Label>
                <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v as Priority })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {PRIORITY_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>状态</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as LearningStatus })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {LEARNING_STATUS_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>进度 ({form.progress}%)</Label>
                <Input type="range" min="0" max="100" value={form.progress} onChange={(e) => setForm({ ...form, progress: Number(e.target.value) })} />
              </div>
              <div>
                <Label>开始日期</Label>
                <Input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
              </div>
              <div>
                <Label>截止日期</Label>
                <Input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
              </div>
              <div className="col-span-2">
                <Label>学习资料链接</Label>
                <Input value={form.resourceLink} onChange={(e) => setForm({ ...form, resourceLink: e.target.value })} placeholder="https://..." />
              </div>
              <div className="col-span-2">
                <Label>学习笔记</Label>
                <Input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </div>
              <div className="col-span-2">
                <Label>输出成果</Label>
                <Input value={form.output} onChange={(e) => setForm({ ...form, output: e.target.value })} placeholder="如 整理成面试回答" />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <Button variant="outline" onClick={() => { setDialogOpen(false); setEditingId(null) }}>取消</Button>
              <Button onClick={handleSubmit} disabled={!form.title.trim()}>保存</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {deleteError && (
        <div className="mb-4 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">{deleteError}</div>
      )}

      {filtered.length === 0 ? (
        <Card><CardContent className="flex items-center justify-center py-12 text-muted-foreground">暂无学习任务，点击"新增任务"开始</CardContent></Card>
      ) : viewMode === 'table' ? (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>任务</TableHead>
                <TableHead>分类</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>进度</TableHead>
                <TableHead>优先级</TableHead>
                <TableHead className="w-20">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="font-medium">{t.title}</TableCell>
                  <TableCell>{t.category}</TableCell>
                  <TableCell>{t.status}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${t.progress}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{t.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell><PriorityBadge priority={t.priority} /></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(t)}><Pencil className="h-3.5 w-3.5 text-muted-foreground" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => checkDelete(t.id)}><Trash2 className="h-3.5 w-3.5 text-muted-foreground" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        /* Kanban */
        <div className="grid grid-cols-4 gap-4 h-[calc(100vh-200px)]">
          {(['未开始', '进行中', '需复习', '已完成'] as const).map((col) => (
            <div key={col} className="bg-muted/30 rounded-lg p-3 flex flex-col">
              <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                {col}
                <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full">
                  {filtered.filter((t) => t.status === col).length}
                </span>
              </h3>
              <div className="space-y-2 overflow-y-auto flex-1">
                {filtered.filter((t) => t.status === col).map((t) => (
                  <Card key={t.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openEdit(t)}>
                    <CardContent className="p-3">
                      <p className="text-sm font-medium">{t.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{t.category}</span>
                        <PriorityBadge priority={t.priority} />
                      </div>
                      {t.progress > 0 && (
                        <div className="flex items-center gap-1 mt-1">
                          <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${t.progress}%` }} />
                          </div>
                          <span className="text-xs text-muted-foreground">{t.progress}%</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog open={!!deleteTarget} onOpenChange={(o) => { if (!o) setDeleteTarget(null) }} title="确认删除" description="确定要删除这个学习任务吗？" onConfirm={handleDelete} />
    </PageShell>
  )
}
