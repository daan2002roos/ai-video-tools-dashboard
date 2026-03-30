import { useEffect } from 'react'
import ReactDOM from 'react-dom'
import type { AITool } from '../../types'
import { Avatar } from '../ui/Avatar'
import { CategoryBadge, PricingBadge } from '../ui/Badge'
import { StarRating } from '../ui/StarRating'
import { ToolFeatureList } from './ToolFeatureList'

interface ToolModalProps {
  tool: AITool | null
  isOpen: boolean
  onClose: () => void
}

function formatMAU(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return n.toString()
}

const RADAR_LABELS: Record<string, string> = {
  outputQuality: 'Output Quality',
  easeOfUse: 'Ease of Use',
  youtubeSuitability: 'YouTube Fit',
  generationSpeed: 'Speed',
  pricingValue: 'Pricing Value',
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-600 dark:text-gray-400">{label}</span>
        <span className="font-semibold text-gray-900 dark:text-white">{value}/10</span>
      </div>
      <div className="h-1.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-teal-500 rounded-full transition-all"
          style={{ width: `${value * 10}%` }}
        />
      </div>
    </div>
  )
}

export function ToolModal({ tool, isOpen, onClose }: ToolModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!tool) return null

  return ReactDOM.createPortal(
    <div className={`fixed inset-0 z-50 flex ${isOpen ? '' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Drawer */}
      <div
        className={`absolute right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-surface-2 shadow-2xl flex flex-col transition-transform duration-220 ${
          isOpen ? 'translate-x-0 animate-slide-in-right' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-start gap-4 p-5 border-b border-gray-200 dark:border-white/10">
          <Avatar name={tool.name} logoUrl={tool.logoUrl} category={tool.category} size="lg" />
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{tool.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{tool.company} · {tool.releaseYear}</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <CategoryBadge category={tool.category} size="md" />
              <PricingBadge pricing={tool.pricingModel} size="md" />
              {tool.apiAvailable && (
                <span className="text-xs px-2 py-0.5 rounded-full border bg-blue-500/10 text-blue-400 border-blue-500/30 font-medium">API</span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors shrink-0"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-50 dark:bg-surface-3 rounded-lg p-3 text-center">
              <StarRating value={tool.rating} showValue size="sm" />
              <p className="text-xs text-gray-400 mt-1">Rating</p>
            </div>
            <div className="bg-gray-50 dark:bg-surface-3 rounded-lg p-3 text-center">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{formatMAU(tool.monthlyActiveUsers)}</p>
              <p className="text-xs text-gray-400 mt-0.5">MAU</p>
            </div>
            <div className="bg-gray-50 dark:bg-surface-3 rounded-lg p-3 text-center">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{tool.releaseYear}</p>
              <p className="text-xs text-gray-400 mt-0.5">Launched</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">About</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{tool.description}</p>
          </div>

          {/* YouTube Scores */}
          <div>
            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">YouTube Creator Scores</h4>
            <div className="space-y-3">
              {Object.entries(tool.radarScores).map(([key, val]) => (
                <ScoreBar key={key} label={RADAR_LABELS[key] ?? key} value={val} />
              ))}
            </div>
          </div>

          {/* Features & use cases */}
          <ToolFeatureList features={tool.keyFeatures} useCases={tool.useCases} />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-white/10">
          <a
            href={tool.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-teal-500 hover:bg-teal-600 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Visit {tool.name}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        </div>
      </div>
    </div>,
    document.body
  )
}
