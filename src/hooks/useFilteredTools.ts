import { useMemo } from 'react'
import type { AITool, FilterState, SortState } from '../types'

export function useFilteredTools(
  tools: AITool[],
  filters: FilterState,
  sort: SortState
): AITool[] {
  return useMemo(() => {
    let result = tools.filter(tool => {
      if (filters.search) {
        const q = filters.search.toLowerCase()
        const match =
          tool.name.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.company.toLowerCase().includes(q) ||
          tool.keyFeatures.some(f => f.toLowerCase().includes(q)) ||
          tool.useCases.some(u => u.toLowerCase().includes(q))
        if (!match) return false
      }

      if (filters.categories.length > 0 && !filters.categories.includes(tool.category)) {
        return false
      }

      if (filters.pricingModels.length > 0 && !filters.pricingModels.includes(tool.pricingModel)) {
        return false
      }

      if (filters.useCases.length > 0) {
        const hasUseCase = filters.useCases.some(uc => tool.useCases.includes(uc))
        if (!hasUseCase) return false
      }

      if (filters.apiOnly && !tool.apiAvailable) return false

      return true
    })

    result = [...result].sort((a, b) => {
      let aVal: string | number
      let bVal: string | number

      switch (sort.field) {
        case 'name':
          aVal = a.name.toLowerCase()
          bVal = b.name.toLowerCase()
          break
        case 'rating':
          aVal = a.rating
          bVal = b.rating
          break
        case 'monthlyActiveUsers':
          aVal = a.monthlyActiveUsers
          bVal = b.monthlyActiveUsers
          break
        case 'releaseYear':
          aVal = a.releaseYear
          bVal = b.releaseYear
          break
        default:
          return 0
      }

      if (aVal < bVal) return sort.direction === 'asc' ? -1 : 1
      if (aVal > bVal) return sort.direction === 'asc' ? 1 : -1
      return 0
    })

    return result
  }, [tools, filters, sort])
}
