import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  ShoppingCart,
  TrendingDown,
  Users,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

const stats = [
  {
    label: 'Usuarios totales',
    value: '12,438',
    delta: '+12.5%',
    positive: true,
    icon: Users,
  },
  {
    label: 'Pedidos hoy',
    value: '348',
    delta: '+4.2%',
    positive: true,
    icon: ShoppingCart,
  },
  {
    label: 'Ingresos del mes',
    value: '$48,290',
    delta: '+18.1%',
    positive: true,
    icon: DollarSign,
  },
  {
    label: 'Tasa de rebote',
    value: '2.4%',
    delta: '-0.8%',
    positive: true,
    icon: TrendingDown,
  },
]

const recentOrders = [
  { id: '#1024', customer: 'María García', total: '$249.00' },
  { id: '#1023', customer: 'Juan Pérez', total: '$89.50' },
  { id: '#1022', customer: 'Ana López', total: '$1,250.00' },
  { id: '#1021', customer: 'Carlos Ruiz', total: '$45.00' },
  { id: '#1020', customer: 'Laura Méndez', total: '$320.75' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Resumen general de la actividad de la plataforma.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, delta, positive, icon: Icon }) => {
          const TrendIcon = positive ? ArrowUpRight : ArrowDownRight
          return (
            <Card key={label}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardDescription>{label}</CardDescription>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p
                  className={`mt-1 flex items-center text-xs ${
                    positive ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  <TrendIcon className="mr-1 h-3 w-3" />
                  {delta} vs. mes anterior
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Actividad reciente</CardTitle>
            <CardDescription>Vista general de los últimos 30 días.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid h-64 place-items-center rounded-lg border-2 border-dashed text-sm text-muted-foreground">
              Gráfico aquí
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimos pedidos</CardTitle>
            <CardDescription>Pedidos completados recientemente.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentOrders.map((order, i) => (
              <div key={order.id}>
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{order.id}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {order.customer}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{order.total}</span>
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                      OK
                    </Badge>
                  </div>
                </div>
                {i < recentOrders.length - 1 && <Separator className="mt-3" />}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
