const stats = [
  { label: 'Usuarios totales', value: '12,438', delta: '+12.5%', positive: true },
  { label: 'Pedidos hoy', value: '348', delta: '+4.2%', positive: true },
  { label: 'Ingresos del mes', value: '$48,290', delta: '+18.1%', positive: true },
  { label: 'Tasa de rebote', value: '2.4%', delta: '-0.8%', positive: true },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Resumen general de la actividad de la plataforma.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{s.value}</p>
            <p
              className={`mt-2 text-xs font-medium ${
                s.positive ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {s.delta} vs. mes anterior
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">Actividad reciente</h2>
          <div className="mt-4 grid h-64 place-items-center rounded-lg border-2 border-dashed border-slate-200 text-sm text-slate-400">
            Gráfico aquí
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Últimos pedidos</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {['#1024', '#1023', '#1022', '#1021', '#1020'].map((id) => (
              <li key={id} className="flex items-center justify-between py-3 text-sm">
                <span className="font-medium text-slate-700">{id}</span>
                <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                  Completado
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
