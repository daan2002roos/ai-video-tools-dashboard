import { tools } from '../data/tools'
import { BarChartMAU } from '../components/charts/BarChartMAU'
import { PieChartCategory } from '../components/charts/PieChartCategory'
import { BarChartPricing } from '../components/charts/BarChartPricing'
import { TimelineChart } from '../components/charts/TimelineChart'

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white dark:bg-surface-2 rounded-xl border border-gray-200 dark:border-white/10 p-4">
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
    </div>
  )
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-surface-2 rounded-xl border border-gray-200 dark:border-white/10 p-5">
      <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{title}</h2>
      {children}
    </div>
  )
}

export function Analytics() {
  const totalMAU = tools.reduce((s, t) => s + t.monthlyActiveUsers, 0)
  const avgRating = (tools.reduce((s, t) => s + t.rating, 0) / tools.length).toFixed(1)
  const apiCount = tools.filter(t => t.apiAvailable).length

  function formatMAUShort(n: number) {
    if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)}M`
    return `${(n / 1_000).toFixed(0)}K`
  }

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Analytics</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Market overview of AI video tools</p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <StatCard label="Tools tracked" value={tools.length} />
        <StatCard label="Combined est. users" value={formatMAUShort(totalMAU)} />
        <StatCard label="Avg. rating" value={avgRating} />
        <StatCard label="Tools with API" value={`${apiCount} / ${tools.length}`} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Top 10 Tools by Estimated Monthly Users">
          <BarChartMAU tools={tools} />
        </ChartCard>

        <ChartCard title="Distribution by Category">
          <PieChartCategory tools={tools} />
        </ChartCard>

        <ChartCard title="Pricing Model Breakdown">
          <BarChartPricing tools={tools} />
        </ChartCard>

        <ChartCard title="Tools by Release Year">
          <TimelineChart tools={tools} />
        </ChartCard>
      </div>
    </div>
  )
}
