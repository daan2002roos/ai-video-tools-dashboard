import { useState } from 'react'
import { tools } from '../data/tools'
import { useFilteredTools } from '../hooks/useFilteredTools'
import { useApp } from '../context/AppContext'
import type { FilterState, SortState } from '../types'
import { ToolCard } from '../components/tool/ToolCard'
import { ToolModal } from '../components/tool/ToolModal'
import { SearchInput } from '../components/ui/SearchInput'
import { FilterBar } from '../components/ui/FilterBar'
import { SortSelect } from '../components/ui/SortSelect'
import { DarkModeToggle } from '../components/ui/DarkModeToggle'

const DEFAULT_FILTERS: FilterState = {
  search: '',
  categories: [],
  pricingModels: [],
  useCases: [],
  apiOnly: false,
}

const DEFAULT_SORT: SortState = { field: 'rating', direction: 'desc' }

export function OverviewGrid() {
  const { selectedTools, toggleToolSelection, setCurrentView, activeModal, openModal, closeModal } = useApp()
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [sort, setSort] = useState<SortState>(DEFAULT_SORT)
  const [selectionMode, setSelectionMode] = useState(false)

  const filtered = useFilteredTools(tools, filters, sort)
  const activeTool = tools.find(t => t.id === activeModal) ?? null

  const handleCompare = () => {
    if (selectedTools.length >= 2) {
      setCurrentView('headtohead')
    }
  }

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Page header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">AI Video Tools</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{filtered.length} tools · for YouTube creators</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectionMode(m => !m)}
            className={`text-sm px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              selectionMode
                ? 'bg-teal-500 border-teal-500 text-white'
                : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-teal-500/50'
            }`}
          >
            {selectionMode ? `Select (${selectedTools.length}/4)` : 'Compare'}
          </button>
          {selectionMode && selectedTools.length >= 2 && (
            <button
              onClick={handleCompare}
              className="text-sm px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-600 text-white font-medium transition-colors"
            >
              Compare →
            </button>
          )}
          <DarkModeToggle className="hidden md:flex" />
        </div>
      </div>

      {/* Search + sort */}
      <div className="flex gap-2 mb-3">
        <div className="flex-1">
          <SearchInput
            value={filters.search}
            onChange={search => setFilters(f => ({ ...f, search }))}
          />
        </div>
        <SortSelect sort={sort} onChange={setSort} />
      </div>

      {/* Filters */}
      <div className="mb-5 overflow-x-auto pb-1">
        <FilterBar filters={filters} onChange={setFilters} />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <svg className="mx-auto mb-3 opacity-50" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <p className="text-sm">No tools match your filters.</p>
          <button
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="mt-2 text-sm text-teal-500 hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filtered.map(tool => (
            <ToolCard
              key={tool.id}
              tool={tool}
              isSelected={selectedTools.includes(tool.id)}
              selectionMode={selectionMode}
              onSelect={toggleToolSelection}
              onClick={id => !selectionMode && openModal(id)}
            />
          ))}
        </div>
      )}

      <ToolModal tool={activeTool} isOpen={!!activeModal} onClose={closeModal} />
    </div>
  )
}
