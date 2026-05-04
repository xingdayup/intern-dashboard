import type { ApplicationStatus } from '@/types/application'

const colorMap: Record<ApplicationStatus, string> = {
  '收藏': 'bg-purple-100 text-purple-700',
  '待投递': 'bg-sky-100 text-sky-700',
  '已投递': 'bg-blue-100 text-blue-700',
  '笔试': 'bg-yellow-100 text-yellow-700',
  '一面': 'bg-amber-100 text-amber-700',
  '二面': 'bg-orange-100 text-orange-700',
  'HR面': 'bg-rose-100 text-rose-700',
  'Offer': 'bg-green-100 text-green-700',
  '拒绝': 'bg-red-100 text-red-700',
  '无反馈': 'bg-gray-100 text-gray-500',
  '放弃': 'bg-gray-100 text-gray-400',
}

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${colorMap[status]}`}>
      {status}
    </span>
  )
}
