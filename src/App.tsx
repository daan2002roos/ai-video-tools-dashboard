import { useApp } from './context/AppContext'
import { Layout } from './components/layout/Layout'
import { OverviewGrid } from './views/OverviewGrid'
import { ComparisonTable } from './views/ComparisonTable'
import { HeadToHead } from './views/HeadToHead'
import { Analytics } from './views/Analytics'

export function App() {
  const { currentView } = useApp()

  return (
    <Layout>
      <div className="animate-fade-in">
        {currentView === 'overview'    && <OverviewGrid />}
        {currentView === 'comparison'  && <ComparisonTable />}
        {currentView === 'headtohead'  && <HeadToHead />}
        {currentView === 'analytics'   && <Analytics />}
      </div>
    </Layout>
  )
}
