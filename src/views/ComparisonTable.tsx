import { useState } from 'react'
import { tools } from '../data/tools'
import { useApp } from '../context/AppContext'
import type { AITool, SortField, SortDirection } from '../types'
import { CategoryBadge, PricingBadge } from '../components/ui/Badge'
import { StarRating } from '../components/ui/StarRating'
import { Avatar } from '../components/ui/Avatar'
import { ToolModal } from '../components/tool/ToolModal'

type ColumnKey = 'name' | 'category' | 'pricing' | 'rating' | 'users' | 'api' | 'year' | 'features' | 'useCases'

interface Column {
  key: ColumnKey
  label: string
  visible: boolean
  sortable: boolean
}

const INITIAL_COLUMNS: Column[] = [
  { key: 'name',     label: 'Tool',        visible: true,  sortable: true },
  { key: 'category', label: 'Category',    visible: true,  sortable: false },
  { key: 'pricing',  label: 'Pricing',     visible: true,  sortable: false },
  { key: 'rating',   label: 'Rating',      visible: true,  sortable: true },
  { key: 'users',    label: 'Est. Users',  visible: true,  sortable: true },
  { key: 'api',      label: 'API',         visible: true,  sortable: false },
  { key: 'year',     label: 'Year',        visible: true,  sortable: true },
  { key: 'features', label: 'Key Features',visible: false, sortable: false },
  { key: 'useCases', label: 'Use Cases',   visible: false, sortable: false },
]

function formatMAU(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return n.toString()
}

const SORT_MAP: Partial<Record<ColumnKey, SortField>> = {
  name: 'name',
  rating: 'rating',
  users: 'monthlyActiveUsers',
  year: 'releaseYear',
}

export function ComparisonTable() {
  const { openModal, activeModal, closeModal } = useApp()
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS)
  const [sortField, setSortField] = useState<SortField>('rating')
  const [sortDir, setSortDir] = useState<SortDirection>('desc')
  const [showColMenu, setShowColMenu] = useState(false)

  const activeTool = tools.find(t => t.id === activeModal) ?? null

  const sorted = [...tools].sort((a, b) => {
    let av: string | number, bv: string | number
    switch (sortField) {
      case 'name': av = a.name.toLowerCase(); bv = b.name.toLowerCase(); break
      case 'rating': av = a.rating; bv = b.rating; break
      case 'monthlyActiveUsers': av = a.monthlyActiveUsers; bv = b.monthlyActiveUsers; break
      case 'releaseYear': av = a.releaseYear; bv = b.releaseYear; break
      default: return 0
    }
    if (av < bv) return sortDir === 'asc' ? -1 : 1
    if (av > bv) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const handleSort = (col: Column) => {
    if (!col.sortable) return
    const field = SORT_MAP[col.key]
    if (!field) return
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  const toggleCol = (key: ColumnKey) => {
    setColumns(cols => cols.map(c => c.key === key ? { ...c, visible: !c.visible } : c))
  }

  const visibleCols = columns.filter(c => c.visible)

  const renderCell = (col: Column, tool: AITool) => {
    switch (col.key) {
      case 'name':
        return (
          <div className="flex items-center gap-2.5">
            <Avatar name={tool.name} logoUrl={tool.logoUrl} category={tool.category} size="sm" />
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white whitespace-nowrap">{tool.name}</p>
              <p className="text-xs text-gray-400">{tool.company}</p>
            </div>
          </div>
        )
      case 'category':
        return <CategoryBadge category={tool.category} />
      case 'pricing':
        return <PricingBadge pricing={tool.pricingModel} />
      case 'rating':
        return <StarRating value={tool.rating} size="sm" />
      case 'users':
        return <span className="text-sm text-gray-700 dark:text-gray-300">{formatMAU(tool.monthlyActiveUsers)}</span>
      case 'api':
        return tool.apiAvailable
          ? <span className="text-green-500 font-medium text-sm">Yes</span>
          : <span className="text-gray-400 text-sm">No</span>
      case 'year':
        return <span className="text-sm text-gray-700 dark:text-gray-300">{tool.releaseYear}</span>
      case 'features':
        return (
          <div className="flex flex-wrap gap-1 max-w-xs">
            {tool.keyFeatures.slice(0, 3).map(f => (
              <span key={f} className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300">{f}</span>
            ))}
          </div>
        )
      case 'useCases':
        return (
          <div className="flex flex-wrap gap-1 max-w-xs">
            {tool.useCases.slice(0, 3).map(u => (
              <span key={u} className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300">{u}</span>
            ))}
          </div>
        )
      default:
        return null
    }
  }

  const SortIcon = ({ col }: { col: Column }) => {
    if (!col.sortable) return null
    const active = SORT_MAP[col.key] === sortField
    return (
      <svg
        className={`inline ml-1 transition-opacity ${active ? 'opacity-100' : 'opacity-30'}`}
        width="12" height="12" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        style={{ transform: active && sortDir === 'asc' ? 'rotate(180deg)' : undefined }}
      >
        <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
      </svg>
    )
  }

  return (
    <div className="p-4 md:p-6 max-w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Comparison Table</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">All 20 tools · click a row to see details</p>
        </div>

        {/* Column toggle */}
        <div className="relative">
          <button
            onClick={() => setShowColMenu(m => !m)}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-white/20 transition-colors flex items-center gap-1.5"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="21" y1="4" x2="14" y2="4"/><line x1="10" y1="4" x2="3" y2="4"/>
              <line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/>
              <line x1="21" y1="20" x2="16" y2="20"/><line x1="12" y1="20" x2="3" y2="20"/>
              <line x1="14" y1="2" x2="14" y2="6"/><line x1="8" y1="10" x2="8" y2="14"/>
              <line x1="16" y1="18" x2="16" y2="22"/>
            </svg>
            Columns
          </button>
          {showColMenu && (
            <div className="absolute right-0 top-full mt-1 z-20 bg-white dark:bg-surface-3 border border-gray-200 dark:border-white/10 rounded-xl shadow-lg p-3 min-w-[160px]">
              {columns.map(col => (
                <label key={col.key} className="flex items-center gap-2 py-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={col.visible}
                    onChange={() => toggleCol(col.key)}
                    className="accent-teal-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{col.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-surface-3">
              {visibleCols.map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col)}
                  className={`text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap ${
                    col.sortable ? 'cursor-pointer hover:text-gray-900 dark:hover:text-white' : ''
                  }`}
                >
                  {col.label}
                  <SortIcon col={col} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((tool, i) => (
              <tr
                key={tool.id}
                onClick={() => openModal(tool.id)}
                className={`border-b border-gray-100 dark:border-white/5 cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-white/5 ${
                  i % 2 === 0 ? '' : 'bg-gray-50/50 dark:bg-white/[0.02]'
                }`}
              >
                {visibleCols.map(col => (
                  <td key={col.key} className="px-4 py-3">
                    {renderCell(col, tool)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ToolModal tool={activeTool} isOpen={!!activeModal} onClose={closeModal} />
    </div>
  )
}
