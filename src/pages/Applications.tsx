import { useState } from 'react'
import { Plus, Trash2, Pencil, Eye } from 'lucide-react'
import { useApplications } from '@/hooks/useApplications'
import { useResumes } from '@/hooks/useResumes'
import { useInterviews } from '@/hooks/useInterviews'
import { PageShell } from '@/components/layout/PageShell'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { PriorityBadge } from '@/components/shared/PriorityBadge'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { ApplicationDetail } from '@/pages/ApplicationDetail'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { STATUS_OPTIONS, DIRECTION_OPTIONS, PRIORITY_OPTIONS, CHANNEL_OPTIONS } from '@/constants'
import type { Application, ApplicationStatus, ApplicationFormData } from '@/types/application'
import type { Direction, Priority } from '@/types/common'
import type { Channel } from '@/types/application'

const emptyForm: ApplicationFormData = {
  company: '',
  position: '',
  direction: '算法',
  city: '',
  status: '收藏',
  priority: '中',
  channel: '官网',
  referrer: '',
  jdLink: '',
  jdText: '',
  submitDate: '',
  resumeVersionId: '',
  nextAction: '',
  followUpDate: '',
  notes: '',
}

export default function Applications() {
  const { applications, addApplication, updateApplication, deleteApplication } = useApplications()
  const { resumes } = useResumes()
  const { interviews } = useInterviews()

  // Filters
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<ApplicationStatus | 'all'>('all')
  const [filterDirection, setFilterDirection] = useState<Direction | 'all'>('all')
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all')
  const [filterChannel, setFilterChannel] = useState<Channel | 'all'>('all')

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<ApplicationFormData>({ ...emptyForm })

  // Detail drawer
  const [detailApp, setDetailApp] = useState<Application | null>(null)

  // Delete confirm
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState('')

  const canDeleteApplication = (id: string) => {
    const refs = interviews.filter((iv) => iv.applicationId === id)
    if (refs.length > 0) {
      setDeleteError(`该岗位有 ${refs.length} 条面试记录，请先删除面试记录再删除岗位`)
      return false
    }
    setDeleteError('')
    setDeleteTarget(id)
    return true
  }

  // Filter
  const filtered = applications.filter((a) => {
    if (search) {
      const q = search.toLowerCase()
      if (!a.company.toLowerCase().includes(q) && !a.position.toLowerCase().includes(q)) return false
    }
    if (filterStatus !== 'all' && a.status !== filterStatus) return false
    if (filterDirection !== 'all' && a.direction !== filterDirection) return false
    if (filterPriority !== 'all' && a.priority !== filterPriority) return false
    if (filterChannel !== 'all' && a.channel !== filterChannel) return false
    return true
  })

  const openNew = () => {
    setEditingId(null)
    setForm({ ...emptyForm })
    setDialogOpen(true)
  }

  const openEdit = (app: Application) => {
    setEditingId(app.id)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, createdAt, updatedAt, ...formData } = app
    setForm(formData)
    setDialogOpen(true)
  }

  const handleSubmit = () => {
    if (!form.company.trim() || !form.position.trim()) return
    if (editingId) {
      updateApplication({
        ...form,
        id: editingId,
        createdAt: applications.find((a) => a.id === editingId)?.createdAt ?? '',
        updatedAt: '',
      })
    } else {
      addApplication(form)
    }
    setForm({ ...emptyForm })
    setEditingId(null)
    setDialogOpen(false)
  }

  const handleDelete = () => {
    if (deleteTarget) {
      deleteApplication(deleteTarget)
      setDeleteTarget(null)
    }
  }

  return (
    <PageShell title="岗位投递管理">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Input
          placeholder="搜索公司/岗位..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-48"
        />
        <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as ApplicationStatus | 'all')}>
          <SelectTrigger className="w-28"><SelectValue placeholder="状态" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            {STATUS_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterDirection} onValueChange={(v) => setFilterDirection(v as Direction | 'all')}>
          <SelectTrigger className="w-28"><SelectValue placeholder="方向" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部方向</SelectItem>
            {DIRECTION_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterPriority} onValueChange={(v) => setFilterPriority(v as Priority | 'all')}>
          <SelectTrigger className="w-24"><SelectValue placeholder="优先级" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部优先级</SelectItem>
            {PRIORITY_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterChannel} onValueChange={(v) => setFilterChannel(v as Channel | 'all')}>
          <SelectTrigger className="w-28"><SelectValue placeholder="渠道" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部渠道</SelectItem>
            {CHANNEL_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <div className="flex-1" />
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={
            <Button onClick={openNew}>
              <Plus className="h-4 w-4 mr-1" />
              新增岗位
            </Button>
          } />
          <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? '编辑岗位' : '新增岗位'}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>公司名称 *</Label>
                <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="如 阿里" />
              </div>
              <div>
                <Label>岗位名称 *</Label>
                <Input value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} placeholder="如 AI 研发实习生" />
              </div>
              <div>
                <Label>岗位方向</Label>
                <Select value={form.direction} onValueChange={(v) => setForm({ ...form, direction: v as Direction })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {DIRECTION_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>城市</Label>
                <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="如 杭州" />
              </div>
              <div>
                <Label>状态</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as ApplicationStatus })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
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
                <Label>投递渠道</Label>
                <Select value={form.channel} onValueChange={(v) => setForm({ ...form, channel: v as Channel })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CHANNEL_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>内推人</Label>
                <Input value={form.referrer} onChange={(e) => setForm({ ...form, referrer: e.target.value })} />
              </div>
              <div>
                <Label>投递日期</Label>
                <Input value={form.submitDate} onChange={(e) => setForm({ ...form, submitDate: e.target.value })} type="date" />
              </div>
              <div>
                <Label>跟进日期</Label>
                <Input value={form.followUpDate} onChange={(e) => setForm({ ...form, followUpDate: e.target.value })} type="date" />
              </div>
              <div className="col-span-2">
                <Label>JD 链接</Label>
                <Input value={form.jdLink} onChange={(e) => setForm({ ...form, jdLink: e.target.value })} placeholder="https://..." />
              </div>
              <div>
                <Label>简历版本</Label>
                <Select value={form.resumeVersionId} onValueChange={(v) => setForm({ ...form, resumeVersionId: v ?? '' })}>
                  <SelectTrigger><SelectValue placeholder="选择简历" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">无</SelectItem>
                    {resumes.map((r) => (
                      <SelectItem key={r.id} value={r.id}>{r.name}{r.isMain ? ' (主)' : ''}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label>下一步行动</Label>
                <Input value={form.nextAction} onChange={(e) => setForm({ ...form, nextAction: e.target.value })} placeholder="如 准备项目复盘" />
              </div>
              <div className="col-span-2">
                <Label>备注</Label>
                <Input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <Button variant="outline" onClick={() => { setDialogOpen(false); setEditingId(null) }}>取消</Button>
              <Button onClick={handleSubmit} disabled={!form.company.trim() || !form.position.trim()}>保存</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {deleteError && (
        <div className="mb-4 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">{deleteError}</div>
      )}

      {/* Table or Empty */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex items-center justify-center py-12 text-muted-foreground">
            暂无岗位，点击"新增岗位"开始
          </CardContent>
        </Card>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>公司</TableHead>
                <TableHead>岗位</TableHead>
                <TableHead>方向</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>优先级</TableHead>
                <TableHead className="w-24">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((app) => (
                <TableRow key={app.id} className="cursor-pointer" onClick={() => setDetailApp(app)}>
                  <TableCell className="font-medium">{app.company}</TableCell>
                  <TableCell>{app.position}</TableCell>
                  <TableCell>{app.direction}</TableCell>
                  <TableCell><StatusBadge status={app.status} /></TableCell>
                  <TableCell><PriorityBadge priority={app.priority} /></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" onClick={() => openEdit(app)}>
                        <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDetailApp(app)}>
                        <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => canDeleteApplication(app.id)}>
                        <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Detail Drawer */}
      {detailApp && (
        <ApplicationDetail
          application={detailApp}
          open={!!detailApp}
          onClose={() => setDetailApp(null)}
        />
      )}

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(o) => { if (!o) setDeleteTarget(null) }}
        title="确认删除"
        description="确定要删除这个岗位吗？此操作不可撤销。"
        onConfirm={handleDelete}
      />
    </PageShell>
  )
}
