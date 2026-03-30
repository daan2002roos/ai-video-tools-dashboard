import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import type { AITool } from '../../types'

interface TimelineChartProps {
  tools: AITool[]
}

export function TimelineChart({ tools }: TimelineChartProps) {
  const byYear: Record<number, string[]> = {}
  tools.forEach(t => {
    if (!byYear[t.releaseYear]) byYear[t.releaseYear] = []
    byYear[t.releaseYear].push(t.name)
  })

  const data = Object.entries(byYear)
    .map(([year, names]) => ({ year: Number(year), count: names.length, tools: names.join(', ') }))
    .sort((a, b) => a.year - b.year)

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null
            const d = payload[0].payload as { year: number; count: number; tools: string }
            return (
              <div className="bg-surface-2 border border-white/10 rounded-lg p-3 text-xs max-w-[200px]">
                <p className="font-semibold text-white mb-1">{d.year}</p>
                <p className="text-gray-400">{d.tools}</p>
              </div>
            )
          }}
          cursor={{ fill: 'rgba(255,255,255,0.04)' }}
        />
        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill="#14b8a6" fillOpacity={0.7 + (i / data.length) * 0.3} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
