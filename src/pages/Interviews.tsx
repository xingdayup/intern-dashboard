import { useState } from 'react'
import { Plus, Trash2, Pencil } from 'lucide-react'
import { useInterviews } from '@/hooks/useInterviews'
import { useApplications } from '@/hooks/useApplications'
import { useLearning } from '@/hooks/useLearning'
import { PageShell } from '@/components/layout/PageShell'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { INTERVIEW_ROUND_OPTIONS, INTERVIEW_FORMAT_OPTIONS, INTERVIEW_RESULT_OPTIONS } from '@/constants'
import type { Interview, InterviewRound, InterviewFormat, InterviewResult } from '@/types/interview'

type InterviewFormData = Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>

const emptyForm: InterviewFormData = {
  applicationId: '', round: '一面', time: '', format: '视频',
  interviewerRole: '', questions: '', performance: '', weaknesses: '',
  summary: '', relatedLearningIds: [], result: '等待中',
}

export default function Interviews() {
  const { interviews, addInterview, updateInterview, deleteInterview } = useInterviews()
  const { applications } = useApplications()
  const { tasks } = useLearning()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<InterviewFormData>({ ...emptyForm })
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const openNew = () => { setEditingId(null); setForm({ ...emptyForm }); setDialogOpen(true) }
  const openEdit = (iv: Interview) => {
    setEditingId(iv.id)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, createdAt, updatedAt, ...fd } = iv
    setForm(fd)
    setDialogOpen(true)
  }

  const handleSubmit = () => {
    if (!form.applicationId || !form.time) return
    if (editingId) {
      updateInterview({ ...form, id: editingId, createdAt: interviews.find((i) => i.id === editingId)?.createdAt ?? '', updatedAt: '' })
    } else {
      addInterview(form)
    }
    setForm({ ...emptyForm }); setEditingId(null); setDialogOpen(false)
  }

  const toggleLearning = (lid: string) => {
    const ids = form.relatedLearningIds.includes(lid)
      ? form.relatedLearningIds.filter((id) => id !== lid)
      : [...form.relatedLearningIds, lid]
    setForm({ ...form, relatedLearningIds: ids })
  }

  const handleDelete = () => {
    if (deleteTarget) { deleteInterview(deleteTarget); setDeleteTarget(null) }
  }

  const getCompanyName = (appId: string) => {
    return applications.find((a) => a.id === appId)?.company ?? appId
  }

  return (
    <PageShell title="面试复盘管理">
      <div className="flex items-center justify-between mb-4">
        <div />
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button onClick={openNew}><Plus className="h-4 w-4 mr-1" />新增面试</Button>} />
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editingId ? '编辑面试' : '新增面试记录'}</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>关联岗位 *</Label>
                <Select value={form.applicationId} onValueChange={(v) => setForm({ ...form, applicationId: v ?? '' })}>
                  <SelectTrigger><SelectValue placeholder="选择岗位" /></SelectTrigger>
                  <SelectContent>
                    {applications.map((a) => (
                      <SelectItem key={a.id} value={a.id}>{a.company} — {a.position}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>面试轮次</Label>
                <Select value={form.round} onValueChange={(v) => setForm({ ...form, round: v as InterviewRound })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {INTERVIEW_ROUND_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>面试时间 *</Label>
                <Input type="datetime-local" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
              </div>
              <div>
                <Label>面试形式</Label>
                <Select value={form.format} onValueChange={(v) => setForm({ ...form, format: v as InterviewFormat })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {INTERVIEW_FORMAT_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>面试官角色</Label>
                <Input value={form.interviewerRole} onChange={(e) => setForm({ ...form, interviewerRole: e.target.value })} placeholder="如 技术面试官" />
              </div>
              <div>
                <Label>面试结果</Label>
                <Select value={form.result} onValueChange={(v) => setForm({ ...form, result: v as InterviewResult })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {INTERVIEW_RESULT_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {/* Retro template */}
              <div className="col-span-2 border-t pt-3 mt-1">
                <h3 className="text-sm font-medium mb-2">面试复盘</h3>
              </div>
              <div className="col-span-2">
                <Label>被问到的问题</Label>
                <Textarea value={form.questions} onChange={(e) => setForm({ ...form, questions: e.target.value })} rows={3} placeholder="面试中被问到的问题..." />
              </div>
              <div className="col-span-2">
                <Label>回答表现</Label>
                <Textarea value={form.performance} onChange={(e) => setForm({ ...form, performance: e.target.value })} rows={2} placeholder="答得好的地方..." />
              </div>
              <div className="col-span-2">
                <Label>暴露的问题</Label>
                <Textarea value={form.weaknesses} onChange={(e) => setForm({ ...form, weaknesses: e.target.value })} rows={2} placeholder="不会或答得差的问题..." />
              </div>
              <div className="col-span-2">
                <Label>复盘结论</Label>
                <Textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={2} placeholder="总结..." />
              </div>

              {/* Related learning tasks */}
              {tasks.length > 0 && (
                <div className="col-span-2">
                  <Label>关联学习任务</Label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {tasks.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => toggleLearning(t.id)}
                        className={`text-xs px-2 py-1 rounded-full border transition-colors ${
                          form.relatedLearningIds.includes(t.id)
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-background text-muted-foreground border-border hover:border-primary'
                        }`}
                      >
                        {t.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <Button variant="outline" onClick={() => { setDialogOpen(false); setEditingId(null) }}>取消</Button>
              <Button onClick={handleSubmit} disabled={!form.applicationId || !form.time}>保存</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {interviews.length === 0 ? (
        <Card><CardContent className="flex items-center justify-center py-12 text-muted-foreground">暂无面试记录，点击"新增面试"开始</CardContent></Card>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>公司</TableHead>
                <TableHead>轮次</TableHead>
                <TableHead>时间</TableHead>
                <TableHead>结果</TableHead>
                <TableHead>复盘</TableHead>
                <TableHead className="w-20">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {interviews.map((iv) => (
                <TableRow key={iv.id}>
                  <TableCell className="font-medium">{getCompanyName(iv.applicationId)}</TableCell>
                  <TableCell>{iv.round}</TableCell>
                  <TableCell className="text-sm">{iv.time}</TableCell>
                  <TableCell>{iv.result}</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-48 truncate">{iv.summary || '—'}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(iv)}><Pencil className="h-3.5 w-3.5 text-muted-foreground" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(iv.id)}><Trash2 className="h-3.5 w-3.5 text-muted-foreground" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <ConfirmDialog open={!!deleteTarget} onOpenChange={(o) => { if (!o) setDeleteTarget(null) }} title="确认删除" description="确定要删除这条面试记录吗？" onConfirm={handleDelete} />
    </PageShell>
  )
}
