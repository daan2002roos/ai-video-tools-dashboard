import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts'
import type { AITool, RadarScores } from '../../types'

const COLORS = ['#14b8a6', '#f43f5e', '#8b5cf6', '#f97316']

const DIMENSION_LABELS: Record<keyof RadarScores, string> = {
  outputQuality: 'Output Quality',
  easeOfUse: 'Ease of Use',
  youtubeSuitability: 'YouTube Fit',
  generationSpeed: 'Speed',
  pricingValue: 'Pricing Value',
}

interface RadarChartProps {
  tools: AITool[]
}

export function ToolRadarChart({ tools }: RadarChartProps) {
  if (tools.length === 0) return null

  const dimensions = Object.keys(DIMENSION_LABELS) as (keyof RadarScores)[]

  const data = dimensions.map(dim => {
    const entry: Record<string, string | number> = { dimension: DIMENSION_LABELS[dim] }
    tools.forEach(t => { entry[t.name] = t.radarScores[dim] })
    return entry
  })

  // Find winner per dimension
  const winners: Record<string, string> = {}
  dimensions.forEach(dim => {
    let maxScore = -1
    let winner = ''
    tools.forEach(t => {
      if (t.radarScores[dim] > maxScore) {
        maxScore = t.radarScores[dim]
        winner = t.name
      }
    })
    winners[DIMENSION_LABELS[dim]] = winner
  })

  return (
    <div>
      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fontSize: 11, fill: '#9ca3af' }}
          />
          {tools.map((tool, i) => (
            <Radar
              key={tool.id}
              name={tool.name}
              dataKey={tool.name}
              stroke={COLORS[i % COLORS.length]}
              fill={COLORS[i % COLORS.length]}
              fillOpacity={0.15}
              strokeWidth={2}
            />
          ))}
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => <span style={{ fontSize: 12, color: '#d1d5db' }}>{value}</span>}
          />
          <Tooltip
            contentStyle={{
              background: '#1e1e2e',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              fontSize: 12,
            }}
          />
        </RadarChart>
      </ResponsiveContainer>

      {/* Winner per dimension */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {dimensions.map((dim, i) => {
          const label = DIMENSION_LABELS[dim]
          const winner = winners[label]
          return (
            <div key={i} className="bg-gray-50 dark:bg-surface-3 rounded-lg px-3 py-2">
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</p>
              <p className="text-xs font-semibold text-green-500 mt-0.5">{winner}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
