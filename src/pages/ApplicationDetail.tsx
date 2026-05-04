import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { PriorityBadge } from '@/components/shared/PriorityBadge'
import type { Application } from '@/types/application'

interface ApplicationDetailProps {
  application: Application
  open: boolean
  onClose: () => void
}

export function ApplicationDetail({ application, open, onClose }: ApplicationDetailProps) {
  const a = application

  return (
    <Sheet open={open} onOpenChange={(o) => { if (!o) onClose() }}>
      <SheetContent side="right" className="w-96 sm:max-w-md">
        <SheetHeader>
          <SheetTitle>岗位详情</SheetTitle>
        </SheetHeader>

        <div className="space-y-4 px-4 flex-1 overflow-y-auto">
          {/* Basic Info */}
          <section>
            <h3 className="text-xs font-medium text-muted-foreground mb-2">基本信息</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-muted-foreground">公司</span> <p>{a.company}</p></div>
              <div><span className="text-muted-foreground">岗位</span> <p>{a.position}</p></div>
              <div><span className="text-muted-foreground">方向</span> <p>{a.direction}</p></div>
              <div><span className="text-muted-foreground">城市</span> <p>{a.city || '—'}</p></div>
              <div>
                <span className="text-muted-foreground">状态</span>
                <p><StatusBadge status={a.status} /></p>
              </div>
              <div>
                <span className="text-muted-foreground">优先级</span>
                <p><PriorityBadge priority={a.priority} /></p>
              </div>
              <div><span className="text-muted-foreground">渠道</span> <p>{a.channel}</p></div>
              <div><span className="text-muted-foreground">内推人</span> <p>{a.referrer || '—'}</p></div>
            </div>
          </section>

          {/* JD Link */}
          {a.jdLink && (
            <section>
              <h3 className="text-xs font-medium text-muted-foreground mb-1">JD 链接</h3>
              <a href={a.jdLink} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 break-all">
                {a.jdLink}
              </a>
            </section>
          )}

          {/* Delivery Record */}
          <section>
            <h3 className="text-xs font-medium text-muted-foreground mb-2">投递记录</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-muted-foreground">投递日期</span> <p>{a.submitDate || '—'}</p></div>
              <div><span className="text-muted-foreground">简历版本</span> <p>{a.resumeVersionId || '—'}</p></div>
            </div>
          </section>

          {/* Next Action */}
          {a.nextAction && (
            <section>
              <h3 className="text-xs font-medium text-muted-foreground mb-1">下一步行动</h3>
              <p className="text-sm">{a.nextAction}</p>
            </section>
          )}

          {/* Notes */}
          {a.notes && (
            <section>
              <h3 className="text-xs font-medium text-muted-foreground mb-1">备注</h3>
              <p className="text-sm text-muted-foreground">{a.notes}</p>
            </section>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
