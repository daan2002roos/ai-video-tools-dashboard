import { createContext, useContext, useState } from 'react'
import type { ViewId } from '../types'

interface AppContextValue {
  currentView: ViewId
  setCurrentView: (view: ViewId) => void
  selectedTools: string[]
  toggleToolSelection: (id: string) => void
  clearSelection: () => void
  activeModal: string | null
  openModal: (id: string) => void
  closeModal: () => void
}

const AppContext = createContext<AppContextValue>({
  currentView: 'overview',
  setCurrentView: () => {},
  selectedTools: [],
  toggleToolSelection: () => {},
  clearSelection: () => {},
  activeModal: null,
  openModal: () => {},
  closeModal: () => {},
})

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentView, setCurrentView] = useState<ViewId>('overview')
  const [selectedTools, setSelectedTools] = useState<string[]>([])
  const [activeModal, setActiveModal] = useState<string | null>(null)

  const toggleToolSelection = (id: string) => {
    setSelectedTools(prev => {
      if (prev.includes(id)) return prev.filter(t => t !== id)
      if (prev.length >= 4) return prev
      return [...prev, id]
    })
  }

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedTools,
        toggleToolSelection,
        clearSelection: () => setSelectedTools([]),
        activeModal,
        openModal: (id) => setActiveModal(id),
        closeModal: () => setActiveModal(null),
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
