import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <span className="inline-flex items-center rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-medium text-brand-700">
            ✨ Nuevo · v1.0 disponible
          </span>
          <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Mensajería rápida con{' '}
            <span className="text-brand-600">Hermes</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            La plataforma todo-en-uno para gestionar comunicaciones,
            usuarios y operaciones desde un único panel.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/admin"
              className="rounded-lg bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
            >
              Probar gratis
            </Link>
            <a
              href="#features"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-600"
            >
              Saber más →
            </a>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Todo lo que necesitas
          </h2>
          <p className="mt-4 text-slate-600">
            Funciones diseñadas para escalar con tu negocio.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Rápido',
              desc: 'Construido sobre Vite y React 19 para máximo rendimiento.',
              icon: '⚡',
            },
            {
              title: 'Seguro',
              desc: 'Autenticación robusta con .NET 10 en el backend.',
              icon: '🔒',
            },
            {
              title: 'Flexible',
              desc: 'Integraciones listas con Angular, React y más.',
              icon: '🧩',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-2xl">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
