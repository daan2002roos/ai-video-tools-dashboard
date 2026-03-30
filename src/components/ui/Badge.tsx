import type { Category, PricingModel } from '../../types'

const CATEGORY_STYLES: Record<string, string> = {
  'Text-to-Video':       'bg-teal-500/15 text-teal-400 border-teal-500/30',
  'Image-to-Video':      'bg-violet-500/15 text-violet-400 border-violet-500/30',
  'Avatar/Presenter':    'bg-rose-500/15 text-rose-400 border-rose-500/30',
  'Video Editing':       'bg-blue-500/15 text-blue-400 border-blue-500/30',
  'Video Enhancement':   'bg-orange-500/15 text-orange-400 border-orange-500/30',
  'Content Repurposing': 'bg-green-500/15 text-green-400 border-green-500/30',
  'AI Voiceover':        'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  'VFX':                 'bg-pink-500/15 text-pink-400 border-pink-500/30',
}

const PRICING_STYLES: Record<PricingModel, string> = {
  free:     'bg-green-500/15 text-green-400 border-green-500/30',
  freemium: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  paid:     'bg-rose-500/15 text-rose-400 border-rose-500/30',
}

interface CategoryBadgeProps {
  category: Category
  size?: 'sm' | 'md'
}

interface PricingBadgeProps {
  pricing: PricingModel
  size?: 'sm' | 'md'
}

const sizeClass = (size: 'sm' | 'md') =>
  size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-0.5'

export function CategoryBadge({ category, size = 'sm' }: CategoryBadgeProps) {
  const style = CATEGORY_STYLES[category] ?? 'bg-gray-500/15 text-gray-400 border-gray-500/30'
  return (
    <span className={`inline-flex items-center rounded-full border font-medium whitespace-nowrap ${sizeClass(size)} ${style}`}>
      {category}
    </span>
  )
}

export function PricingBadge({ pricing, size = 'sm' }: PricingBadgeProps) {
  const style = PRICING_STYLES[pricing]
  const label = pricing.charAt(0).toUpperCase() + pricing.slice(1)
  return (
    <span className={`inline-flex items-center rounded-full border font-medium whitespace-nowrap ${sizeClass(size)} ${style}`}>
      {label}
    </span>
  )
}
