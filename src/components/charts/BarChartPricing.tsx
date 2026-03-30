import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer } from 'recharts'
import type { AITool } from '../../types'

const COLORS = { free: '#22c55e', freemium: '#eab308', paid: '#f43f5e' }

interface BarChartPricingProps {
  tools: AITool[]
}

export function BarChartPricing({ tools }: BarChartPricingProps) {
  const counts = { free: 0, freemium: 0, paid: 0 }
  tools.forEach(t => { counts[t.pricingModel]++ })

  const data = [
    { model: 'Free', count: counts.free, key: 'free' },
    { model: 'Freemium', count: counts.freemium, key: 'freemium' },
    { model: 'Paid', count: counts.paid, key: 'paid' },
  ]

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <XAxis dataKey="model" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
        <Tooltip
          formatter={(v: number) => [v + ' tools', 'Count']}
          contentStyle={{
            background: '#1e1e2e',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            fontSize: 12,
          }}
          cursor={{ fill: 'rgba(255,255,255,0.04)' }}
        />
        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={COLORS[entry.key as keyof typeof COLORS]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
