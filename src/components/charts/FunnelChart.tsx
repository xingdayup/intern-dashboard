import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface FunnelProps {
  data: { label: string; count: number }[]
}

const COLORS = [
  '#a78bfa', '#7dd3fc', '#60a5fa', '#fcd34d', '#fbbf24', '#fb923c', '#f87171', '#4ade80',
]

export function FunnelChart({ data }: FunnelProps) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 20, left: 40, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" allowDecimals={false} />
          <YAxis type="category" dataKey="label" width={50} tick={{ fontSize: 13 }} />
          <Tooltip formatter={(value) => [`${value} 个岗位`, '数量']} />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
