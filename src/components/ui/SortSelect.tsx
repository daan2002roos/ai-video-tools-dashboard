import type { SortField, SortState } from '../../types'

const OPTIONS: { value: SortField; label: string }[] = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'monthlyActiveUsers', label: 'Most Popular' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'releaseYear', label: 'Newest First' },
]

interface SortSelectProps {
  sort: SortState
  onChange: (sort: SortState) => void
}

export function SortSelect({ sort, onChange }: SortSelectProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const field = e.target.value as SortField
    const direction =
      field === 'name' ? 'asc'
      : field === 'releaseYear' ? 'desc'
      : 'desc'
    onChange({ field, direction })
  }

  return (
    <select
      value={sort.field}
      onChange={handleChange}
      className="text-sm px-3 py-2 rounded-lg bg-white dark:bg-surface-3 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500/50 cursor-pointer"
    >
      {OPTIONS.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  )
}
