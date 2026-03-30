import { useState } from 'react'
import { tools } from '../data/tools'
import { useApp } from '../context/AppContext'
import { ToolRadarChart } from '../components/charts/RadarChart'
import { Avatar } from '../components/ui/Avatar'
import { CategoryBadge, PricingBadge } from '../components/ui/Badge'
import { StarRating } from '../components/ui/StarRating'
import { ToolModal } from '../components/tool/ToolModal'
import type { AITool } from '../types'

function formatMAU(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return n.toString()
}

export function HeadToHead() {
  const { selectedTools, toggleToolSelection, clearSelection, openModal, activeModal, closeModal } = useApp()
  const [localSelected, setLocalSelected] = useState<string[]>(selectedTools)

  const selectedToolObjs = localSelected
    .map(id => tools.find(t => t.id === id))
    .filter(Boolean) as AITool[]

  const activeTool = tools.find(t => t.id === activeModal) ?? null

  const toggleLocal = (id: string) => {
    setLocalSelected(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id)
      if (prev.length >= 4) return prev
      return [...prev, id]
    })
  }

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Head-to-Head</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Pick 2–4 tools to compare side by side</p>
      </div>

      {/* Tool selector */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Select Tools ({localSelected.length}/4)
          </p>
          {localSelected.length > 0 && (
            <button
              onClick={() => { setLocalSelected([]); clearSelection() }}
              className="text-xs text-gray-400 hover:text-rose-400 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {tools.map(tool => (
            <button
              key={tool.id}
              onClick={() => toggleLocal(tool.id)}
              disabled={!localSelected.includes(tool.id) && localSelected.length >= 4}
              className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${
                localSelected.includes(tool.id)
                  ? 'bg-teal-500 border-teal-500 text-white'
                  : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-teal-500/50 disabled:opacity-40 disabled:cursor-not-allowed'
              }`}
            >
              <Avatar name={tool.name} category={tool.category} size="sm" className="w-4 h-4 text-[8px]" />
              {tool.name}
            </button>
          ))}
        </div>
      </div>

      {selectedToolObjs.length < 2 ? (
        <div className="text-center py-16 text-gray-400">
          <svg className="mx-auto mb-3 opacity-40" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <p className="text-sm">Select at least 2 tools above to compare</p>
        </div>
      ) : (
        <>
          {/* Radar chart */}
          <div className="bg-white dark:bg-surface-2 rounded-xl border border-gray-200 dark:border-white/10 p-5 mb-5">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">YouTube Creator Score Radar</h2>
            <ToolRadarChart tools={selectedToolObjs} />
          </div>

          {/* Side-by-side cards */}
          <div className={`grid gap-4 ${selectedToolObjs.length === 2 ? 'grid-cols-2' : selectedToolObjs.length === 3 ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
            {selectedToolObjs.map(tool => (
              <div
                key={tool.id}
                onClick={() => openModal(tool.id)}
                className="bg-white dark:bg-surface-2 rounded-xl border border-gray-200 dark:border-white/10 p-4 cursor-pointer hover:border-teal-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Avatar name={tool.name} category={tool.category} size="md" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{tool.name}</p>
                    <p className="text-xs text-gray-400">{tool.company}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  <CategoryBadge category={tool.category} />
                  <PricingBadge pricing={tool.pricingModel} />
                </div>
                <StarRating value={tool.rating} size="sm" />
                <p className="text-xs text-gray-400 mt-1">{formatMAU(tool.monthlyActiveUsers)} users</p>
                <div className="mt-3 space-y-1.5">
                  {Object.entries(tool.radarScores).map(([key, val]) => (
                    <div key={key}>
                      <div className="h-1 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: `${val * 10}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ToolModal tool={activeTool} isOpen={!!activeModal} onClose={closeModal} />
    </div>
  )
}
