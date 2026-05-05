import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const sidebarItems = [
  { to: '/admin', label: 'Dashboard', icon: '◈', end: true },
  { to: '/admin/users', label: 'Usuarios', icon: '○' },
  { to: '/admin/products', label: 'Productos', icon: '▣' },
  { to: '/admin/orders', label: 'Pedidos', icon: '◆' },
  { to: '/admin/analytics', label: 'Analíticas', icon: '◊' },
  { to: '/admin/settings', label: 'Configuración', icon: '⚙' },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-slate-100">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-6">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-white">
            H
          </span>
          <span className="text-lg font-bold text-slate-800">Hermes Admin</span>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {sidebarItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            <span>←</span>
            Volver al sitio
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col lg:pl-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Abrir menú"
          >
            ☰
          </button>

          <div className="flex flex-1 items-center justify-end gap-4">
            <input
              type="search"
              placeholder="Buscar..."
              className="hidden h-9 w-64 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-brand-500 focus:bg-white sm:block"
            />
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Notificaciones"
            >
              🔔
            </button>
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-sm font-semibold text-white">
                A
              </div>
              <div className="hidden text-left text-sm sm:block">
                <p className="font-medium text-slate-800">Admin</p>
                <p className="text-xs text-slate-500">admin@hermes.dev</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
