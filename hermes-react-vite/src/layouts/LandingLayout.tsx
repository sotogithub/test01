import { Link, NavLink, Outlet } from 'react-router-dom'
import { MapPin, Menu, Phone, Scissors } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'

const navItems = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/reservar', label: 'Reservar' },
  { to: '/contacto', label: 'Contacto' },
]

export default function LandingLayout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500 text-white">
              <Scissors className="h-4 w-4" />
            </span>
            <span>
              Don Pelos
              <span className="ml-1 text-xs font-normal text-muted-foreground">Barber Shop</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="bg-brand-500 hover:bg-brand-600 text-white">
              <Link to="/reservar">Reservar cita</Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>Menú</SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1 px-4">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `rounded-md px-3 py-2 text-sm font-medium ${
                          isActive
                            ? 'bg-accent text-accent-foreground'
                            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-zinc-900 text-zinc-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500">
                <Scissors className="h-4 w-4" />
              </span>
              Don Pelos
            </Link>
            <p className="mt-3 text-sm text-zinc-400">
              Estilo clásico, atención moderna. Tu barbería de confianza desde 2010.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Horario</h3>
            <ul className="space-y-1 text-sm text-zinc-400">
              <li>Lun – Vie: 9:00 – 20:00</li>
              <li>Sábado: 9:00 – 18:00</li>
              <li>Domingo: Cerrado</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Contacto</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> +52 555 123 4567
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Av. Reforma 123, CDMX
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Síguenos</h3>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-lg bg-zinc-800 text-xs font-bold hover:bg-brand-500 hover:text-white"
              >
                IG
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-lg bg-zinc-800 text-xs font-bold hover:bg-brand-500 hover:text-white"
              >
                FB
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-800">
          <div className="mx-auto max-w-7xl px-6 py-4 text-center text-xs text-zinc-500">
            © {new Date().getFullYear()} Don Pelos Barber Shop. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
