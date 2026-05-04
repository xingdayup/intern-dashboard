import type { Priority } from '@/types/common'

const colorMap: Record<Priority, string> = {
  '高': 'bg-red-100 text-red-700',
  '中': 'bg-yellow-100 text-yellow-700',
  '低': 'bg-gray-100 text-gray-500',
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${colorMap[priority]}`}>
      {priority}
    </span>
  )
}
