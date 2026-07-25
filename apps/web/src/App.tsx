import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/services', label: 'Servicos' },
  { to: '/professionals', label: 'Profissionais' },
]

function App() {
  const location = useLocation()

  if (location.pathname === '/') {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-950">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-zinc-200 bg-white px-5 py-6 md:block">
        <h1 className="text-xl font-semibold tracking-normal">AgendaFlow AI</h1>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => (
            <Link
              className={`block rounded-md px-3 py-2 text-sm font-medium ${
                location.pathname.startsWith(item.to)
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
              }`}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <section className="md:pl-64">
        <header className="border-b border-zinc-200 bg-white px-5 py-4 md:hidden">
          <h1 className="text-lg font-semibold tracking-normal">AgendaFlow AI</h1>
          <nav className="mt-4 flex gap-2 overflow-x-auto">
            {navItems.map((item) => (
              <Link
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  location.pathname.startsWith(item.to)
                    ? 'bg-zinc-950 text-white'
                    : 'bg-zinc-100 text-zinc-700'
                }`}
                key={item.to}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8">
          <Outlet />
        </div>
      </section>
    </main>
  )
}

export default App
