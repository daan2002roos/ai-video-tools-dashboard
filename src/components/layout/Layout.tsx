import { Sidebar } from './Sidebar'
import { MobileNav } from './MobileNav'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-surface-4 dark:bg-surface-1">
      <Sidebar />
      <main className="flex-1 min-w-0 pb-16 md:pb-0">
        {children}
      </main>
      <MobileNav />
    </div>
  )
}
