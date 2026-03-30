import type { Category, FilterState, PricingModel } from '../../types'
import { ALL_CATEGORIES } from '../../data/tools'

const PRICING_OPTIONS: PricingModel[] = ['free', 'freemium', 'paid']

interface FilterBarProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const toggleCategory = (cat: Category) => {
    const cats = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat]
    onChange({ ...filters, categories: cats })
  }

  const togglePricing = (p: PricingModel) => {
    const models = filters.pricingModels.includes(p)
      ? filters.pricingModels.filter(m => m !== p)
      : [...filters.pricingModels, p]
    onChange({ ...filters, pricingModels: models })
  }

  const hasFilters =
    filters.categories.length > 0 ||
    filters.pricingModels.length > 0 ||
    filters.apiOnly

  return (
    <div className="flex flex-wrap items-center gap-2">
      {[...ALL_CATEGORIES].map(cat => (
        <button
          key={cat}
          onClick={() => toggleCategory(cat)}
          className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
            filters.categories.includes(cat)
              ? 'bg-teal-500 border-teal-500 text-white'
              : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-teal-500/50 hover:text-teal-500'
          }`}
        >
          {cat}
        </button>
      ))}

      <div className="w-px h-4 bg-gray-200 dark:bg-white/10 mx-1" />

      {PRICING_OPTIONS.map(p => (
        <button
          key={p}
          onClick={() => togglePricing(p)}
          className={`text-xs px-2.5 py-1 rounded-full border transition-colors capitalize ${
            filters.pricingModels.includes(p)
              ? 'bg-teal-500 border-teal-500 text-white'
              : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-teal-500/50 hover:text-teal-500'
          }`}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onChange({ ...filters, apiOnly: !filters.apiOnly })}
        className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
          filters.apiOnly
            ? 'bg-teal-500 border-teal-500 text-white'
            : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-teal-500/50 hover:text-teal-500'
        }`}
      >
        API only
      </button>

      {hasFilters && (
        <button
          onClick={() => onChange({ ...filters, categories: [], pricingModels: [], apiOnly: false })}
          className="text-xs text-gray-400 hover:text-rose-400 transition-colors ml-1"
        >
          Clear filters
        </button>
      )}
    </div>
  )
}
