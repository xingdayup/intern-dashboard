import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Briefcase, GraduationCap, FileText, MessageSquare, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: '仪表盘' },
  { to: '/applications', icon: Briefcase, label: '岗位管理' },
  { to: '/learning', icon: GraduationCap, label: '学习进度' },
  { to: '/resumes', icon: FileText, label: '简历版本' },
  { to: '/interviews', icon: MessageSquare, label: '面试复盘' },
  { to: '/settings', icon: Settings, label: '设置' },
]

export function Sidebar() {
  return (
    <aside className="w-52 border-r border-border/60 bg-sidebar flex flex-col shrink-0">
      <div className="px-5 py-4">
        <h1 className="font-semibold text-lg tracking-tight text-foreground/85">
          求职看板
        </h1>
      </div>
      <nav className="flex-1 px-3 py-2 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors',
                'text-muted-foreground hover:text-foreground hover:bg-accent/50',
                isActive && 'bg-accent text-foreground font-medium'
              )
            }
          >
            <Icon className="h-4 w-4 opacity-70" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
