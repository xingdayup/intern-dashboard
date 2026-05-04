import type { ReactNode } from 'react'

export function PageShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">{title}</h1>
      {children}
    </div>
  )
}
