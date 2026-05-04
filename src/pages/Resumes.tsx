import { useState } from 'react'
import { Plus, Trash2, Pencil, Star } from 'lucide-react'
import { useResumes } from '@/hooks/useResumes'
import { useApplications } from '@/hooks/useApplications'
import { PageShell } from '@/components/layout/PageShell'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { DIRECTION_OPTIONS } from '@/constants'
import type { Resume } from '@/types/resume'
import type { Direction } from '@/types/common'

type ResumeFormData = Omit<Resume, 'id'>

const emptyForm: ResumeFormData = {
  name: '', direction: '算法', filePath: '', updatedDate: '',
  mainProjects: [], description: '', isMain: false,
}

export default function Resumes() {
  const { resumes, addResume, updateResume, deleteResume, setMain } = useResumes()
  const { applications } = useApplications()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<ResumeFormData>({ ...emptyForm })

  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState('')

  const openNew = () => { setEditingId(null); setForm({ ...emptyForm }); setDialogOpen(true) }
  const openEdit = (r: Resume) => {
    setEditingId(r.id)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, ...formData } = r
    setForm(formData)
    setDialogOpen(true)
  }

  const handleSubmit = () => {
    if (!form.name.trim()) return
    if (editingId) {
      updateResume({ ...form, id: editingId })
    } else {
      addResume(form)
    }
    setForm({ ...emptyForm }); setEditingId(null); setDialogOpen(false)
  }

  const checkDelete = (id: string) => {
    const refs = applications.filter((a) => a.resumeVersionId === id)
    if (refs.length > 0) {
      setDeleteError(`该简历被 ${refs.length} 个岗位使用中（${refs.map((a) => a.company).join('、')}），无法删除`)
      setDeleteTarget(null)
    } else {
      setDeleteError('')
      setDeleteTarget(id)
    }
  }

  const handleDelete = () => {
    if (deleteTarget) { deleteResume(deleteTarget); setDeleteTarget(null) }
  }

  return (
    <PageShell title="简历版本管理">
      <div className="flex items-center justify-between mb-4">
        <div />
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button onClick={openNew}><Plus className="h-4 w-4 mr-1" />新增简历</Button>} />
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>{editingId ? '编辑简历' : '新增简历'}</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <Label>版本名称 *</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="如 算法岗 简历 v1" />
              </div>
              <div>
                <Label>适用方向</Label>
                <Select value={form.direction} onValueChange={(v) => setForm({ ...form, direction: v as Direction })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {DIRECTION_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>版本说明</Label>
                <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <Button variant="outline" onClick={() => { setDialogOpen(false); setEditingId(null) }}>取消</Button>
              <Button onClick={handleSubmit} disabled={!form.name.trim()}>保存</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {deleteError && (
        <div className="mb-4 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">{deleteError}</div>
      )}

      {resumes.length === 0 ? (
        <Card><CardContent className="flex items-center justify-center py-12 text-muted-foreground">暂无简历版本，点击"新增简历"开始</CardContent></Card>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>版本名称</TableHead>
                <TableHead>适用方向</TableHead>
                <TableHead>说明</TableHead>
                <TableHead>主版本</TableHead>
                <TableHead className="w-28">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resumes.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell>{r.direction}</TableCell>
                  <TableCell className="text-muted-foreground text-sm max-w-48 truncate">{r.description || '—'}</TableCell>
                  <TableCell>
                    {r.isMain ? (
                      <span className="text-yellow-500"><Star className="h-4 w-4 fill-current" /></span>
                    ) : (
                      <Button variant="ghost" size="icon" onClick={() => setMain(r.id)} title="设为主版本">
                        <Star className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(r)}><Pencil className="h-3.5 w-3.5 text-muted-foreground" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => checkDelete(r.id)}><Trash2 className="h-3.5 w-3.5 text-muted-foreground" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <ConfirmDialog open={!!deleteTarget} onOpenChange={(o) => { if (!o) setDeleteTarget(null) }} title="确认删除" description="确定要删除这个简历版本吗？" onConfirm={handleDelete} />
    </PageShell>
  )
}
