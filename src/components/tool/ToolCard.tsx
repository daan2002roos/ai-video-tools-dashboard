import type { AITool } from '../../types'
import { Avatar } from '../ui/Avatar'
import { CategoryBadge, PricingBadge } from '../ui/Badge'
import { StarRating } from '../ui/StarRating'

interface ToolCardProps {
  tool: AITool
  isSelected?: boolean
  selectionMode?: boolean
  onSelect?: (id: string) => void
  onClick: (id: string) => void
}

function formatMAU(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return n.toString()
}

export function ToolCard({ tool, isSelected, selectionMode, onSelect, onClick }: ToolCardProps) {
  return (
    <div
      onClick={() => onClick(tool.id)}
      className={`relative group cursor-pointer rounded-xl border p-4 transition-all duration-150 ${
        isSelected
          ? 'border-teal-500 bg-teal-500/5 dark:bg-teal-500/10'
          : 'border-gray-200 dark:border-white/10 bg-white dark:bg-surface-2 hover:border-gray-300 dark:hover:border-white/20 hover:shadow-md dark:hover:shadow-none'
      }`}
    >
      {/* Selection checkbox */}
      {selectionMode && (
        <button
          onClick={e => { e.stopPropagation(); onSelect?.(tool.id) }}
          className={`absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
            isSelected
              ? 'bg-teal-500 border-teal-500'
              : 'border-gray-300 dark:border-white/30 hover:border-teal-500'
          }`}
        >
          {isSelected && (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>
      )}

      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <Avatar name={tool.name} logoUrl={tool.logoUrl} category={tool.category} size="md" />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">{tool.name}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">{tool.company}</p>
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5 mb-2.5">
        <CategoryBadge category={tool.category} />
        <PricingBadge pricing={tool.pricingModel} />
        {tool.apiAvailable && (
          <span className="text-[10px] px-1.5 py-0.5 rounded-full border bg-blue-500/10 text-blue-400 border-blue-500/30 font-medium">
            API
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">
        {tool.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <StarRating value={tool.rating} size="sm" />
        <span className="text-xs text-gray-400">
          {formatMAU(tool.monthlyActiveUsers)} users
        </span>
      </div>
    </div>
  )
}
