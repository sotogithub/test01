import { Link } from 'react-router-dom'
import { CalendarCheck, Clock, Scissors } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatPrice, services } from '@/data/barbershop'

export default function Services() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center">
        <Badge variant="secondary" className="mb-3">Servicios</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Todos nuestros servicios
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Precios transparentes, sin sorpresas. Selecciona el servicio que necesitas y
          reserva tu cita en segundos.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Card key={s.id} className="flex flex-col">
            <CardHeader>
              <div className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-brand-500/10 text-brand-600">
                <Scissors className="h-5 w-5" />
              </div>
              <CardTitle>{s.name}</CardTitle>
              <CardDescription>{s.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Separator className="mb-4" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {s.duration} min
                </div>
                <div className="text-xl font-bold text-brand-600">
                  {formatPrice(s.price)}
                </div>
              </div>
              <Button asChild className="mt-4 w-full bg-brand-500 hover:bg-brand-600 text-white">
                <Link to={`/reservar?servicio=${s.id}`}>
                  <CalendarCheck className="mr-2 h-4 w-4" />
                  Reservar
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
