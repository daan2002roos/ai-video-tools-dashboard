import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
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

interface PieChartCategoryProps {
  tools: AITool[]
}

export function PieChartCategory({ tools }: PieChartCategoryProps) {
  const counts: Record<string, number> = {}
  tools.forEach(t => { counts[t.category] = (counts[t.category] ?? 0) + 1 })

  const data = Object.entries(counts).map(([name, value]) => ({ name, value }))

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          outerRadius={90}
          innerRadius={50}
          dataKey="value"
          paddingAngle={3}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={CATEGORY_COLORS[entry.name] ?? '#6b7280'} />
          ))}
        </Pie>
        <Tooltip
          formatter={(v: number, name: string) => [v, name]}
          contentStyle={{
            background: '#1e1e2e',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            fontSize: 12,
          }}
          labelStyle={{ color: '#fff' }}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => <span style={{ fontSize: 11, color: '#9ca3af' }}>{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
