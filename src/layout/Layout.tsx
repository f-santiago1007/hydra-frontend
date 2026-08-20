import { Outlet } from 'react-router-dom'
import { Header } from './Header'

export function Layout() {
  return (
    <div className="flex h-svh flex-col bg-hidra-bg text-hidra-text">
      <Header />
      <main className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto h-full w-full max-w-6xl px-6 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
