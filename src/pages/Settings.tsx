import { useState, useRef } from 'react'
import { Download, Upload, Trash2 } from 'lucide-react'
import { useApplications } from '@/hooks/useApplications'
import { useLearning } from '@/hooks/useLearning'
import { useResumes } from '@/hooks/useResumes'
import { useInterviews } from '@/hooks/useInterviews'
import { exportJSON, importJSON, clearAll } from '@/storage/service'
import { validateImportJSON } from '@/lib/validation'
import { toCSV, downloadCSV } from '@/lib/csv'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Settings() {
  const { applications } = useApplications()
  const { tasks } = useLearning()
  const { resumes } = useResumes()
  const { interviews } = useInterviews()

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error'>('success')
  const [clearConfirm, setClearConfirm] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const showMsg = (msg: string, type: 'success' | 'error') => {
    setMessage(msg); setMessageType(type)
    setTimeout(() => setMessage(''), 4000)
  }

  const handleExportJSON = () => {
    const json = exportJSON()
    downloadCSV('internpilot-backup.json', json)
    showMsg('数据已导出', 'success')
  }

  const handleExportCSV = (type: 'apps' | 'learning') => {
    if (type === 'apps') {
      const cols = ['company', 'position', 'direction', 'status', 'priority', 'channel', 'city', 'submitDate', 'nextAction', 'notes']
      const csv = toCSV(applications, cols)
      downloadCSV('applications.csv', csv)
    } else {
      const cols = ['title', 'category', 'status', 'progress', 'priority', 'dueDate', 'notes', 'output']
      const csv = toCSV(tasks, cols)
      downloadCSV('learning.csv', csv)
    }
    showMsg('CSV 已导出', 'success')
  }

  const handleImportClick = () => fileRef.current?.click()

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const text = reader.result as string
      const validation = validateImportJSON(text)
      if (!validation.success) {
        showMsg(`导入失败: ${validation.error}`, 'error')
        return
      }
      const result = importJSON(text)
      if (result.success) {
        showMsg('数据已导入，页面即将刷新', 'success')
        setTimeout(() => window.location.reload(), 800)
      } else {
        showMsg(`导入失败: ${result.error}`, 'error')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleClearAll = () => {
    clearAll()
    setClearConfirm(false)
    window.location.reload()
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">设置与数据导出</h1>

      {message && (
        <div className={`p-3 text-sm rounded-lg ${messageType === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {/* Export */}
        <Card>
          <CardHeader><CardTitle className="text-base">数据导出</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Button onClick={handleExportJSON} className="w-full justify-start" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              导出全部数据 (JSON)
            </Button>
            <Button onClick={() => handleExportCSV('apps')} className="w-full justify-start" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              导出岗位表 (CSV)
            </Button>
            <Button onClick={() => handleExportCSV('learning')} className="w-full justify-start" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              导出学习表 (CSV)
            </Button>
          </CardContent>
        </Card>

        {/* Import & Danger */}
        <Card>
          <CardHeader><CardTitle className="text-base">数据导入</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImportFile} />
            <Button onClick={handleImportClick} className="w-full justify-start" variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              导入 JSON 数据备份
            </Button>

            <div className="border-t pt-3 mt-3">
              <p className="text-xs text-muted-foreground mb-2">
                当前数据：{applications.length} 个岗位 · {tasks.length} 个学习任务 · {resumes.length} 个简历 · {interviews.length} 条面试记录
              </p>
              <Button onClick={() => setClearConfirm(true)} variant="destructive" className="w-full justify-start">
                <Trash2 className="h-4 w-4 mr-2" />
                清空所有数据
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        open={clearConfirm}
        onOpenChange={(o) => { if (!o) setClearConfirm(false) }}
        title="清空所有数据"
        description="此操作将永久删除所有岗位、学习任务、简历和面试记录，不可恢复。确定继续？"
        onConfirm={handleClearAll}
      />
    </div>
  )
}
