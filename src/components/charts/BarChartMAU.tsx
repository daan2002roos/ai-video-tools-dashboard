import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import type { AITool } from '../../types'

const CATEGORY_COLORS: Record<string, string> = {
  'Text-to-Video':       '#14b8a6',
  'Image-to-Video':      '#8b5cf6',
  'Avatar/Presenter':    '#f43f5e',
  'Video Editing':       '#3b82f6',
  'Video Enhancement':   '#f97316',
  'Content Repurposing': '#22c55e',
  'AI Voiceover':        '#eab308',
  'VFX':                 '#ec4899',
}

function formatMAU(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return n.toString()
}

interface BarChartMAUProps {
  tools: AITool[]
}

export function BarChartMAU({ tools }: BarChartMAUProps) {
  const data = [...tools]
    .sort((a, b) => b.monthlyActiveUsers - a.monthlyActiveUsers)
    .slice(0, 10)
    .map(t => ({ name: t.name, mau: t.monthlyActiveUsers, category: t.category }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 40, left: 10, bottom: 0 }}>
        <XAxis
          type="number"
          tickFormatter={formatMAU}
          tick={{ fontSize: 11, fill: '#9ca3af' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fontSize: 11, fill: '#9ca3af' }}
          axisLine={false}
          tickLine={false}
          width={100}
        />
        <Tooltip
          formatter={(v: number) => [formatMAU(v), 'Est. MAU']}
          contentStyle={{
            background: '#1e1e2e',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            fontSize: 12,
          }}
          labelStyle={{ color: '#fff' }}
          cursor={{ fill: 'rgba(255,255,255,0.04)' }}
        />
        <Bar dataKey="mau" radius={[0, 4, 4, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={CATEGORY_COLORS[entry.category] ?? '#6b7280'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
