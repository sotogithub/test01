import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { es } from 'react-day-picker/locale'
import {
  CalendarIcon,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  Scissors,
  User,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar } from '@/components/ui/calendar'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { barbers, formatPrice, services, timeSlots } from '@/data/barbershop'

function formatDate(d: Date) {
  return new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d)
}

export default function Booking() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialService = searchParams.get('servicio') ?? services[0].id

  const [serviceId, setServiceId] = useState(initialService)
  const [barberId, setBarberId] = useState<string>('any')
  const [date, setDate] = useState<Date | undefined>(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  })
  const [time, setTime] = useState<string | undefined>(undefined)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const service = useMemo(
    () => services.find((s) => s.id === serviceId) ?? services[0],
    [serviceId],
  )
  const barber = useMemo(
    () => (barberId === 'any' ? null : barbers.find((b) => b.id === barberId) ?? null),
    [barberId],
  )

  const today = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])

  const isComplete = Boolean(date && time && name.trim() && phone.trim())

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isComplete) {
      toast.error('Completa los campos requeridos', {
        description: 'Necesitamos fecha, hora, nombre y teléfono.',
      })
      return
    }

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      toast.success('¡Cita reservada!', {
        description: `${service.name} el ${formatDate(date!)} a las ${time}. Te enviamos confirmación al WhatsApp.`,
        duration: 6000,
      })
      navigate('/')
    }, 800)
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="text-center">
        <Badge variant="secondary" className="mb-3">Reservar cita</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Agenda tu próximo corte
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Elige servicio, barbero y horario. Te confirmamos por WhatsApp en minutos.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Servicio + Barbero */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scissors className="h-5 w-5 text-brand-600" />
                1. Servicio y barbero
              </CardTitle>
              <CardDescription>
                Selecciona qué necesitas y con quién prefieres atenderte.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="service">Servicio *</Label>
                <Select value={serviceId} onValueChange={setServiceId}>
                  <SelectTrigger id="service">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name} · {formatPrice(s.price)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="barber">Barbero</Label>
                <Select value={barberId} onValueChange={setBarberId}>
                  <SelectTrigger id="barber">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Sin preferencia</SelectItem>
                    {barbers.map((b) => (
                      <SelectItem key={b.id} value={b.id}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Fecha + Hora */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-brand-600" />
                2. Fecha y hora
              </CardTitle>
              <CardDescription>
                {date
                  ? `Disponibilidad para el ${formatDate(date)}`
                  : 'Selecciona un día para ver horarios disponibles.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
              <div>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d)
                    setTime(undefined)
                  }}
                  disabled={{ before: today }}
                  locale={es}
                  className="rounded-md border"
                />
              </div>

              <div>
                <Label className="mb-3 flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  Horario disponible
                </Label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <Button
                      key={slot}
                      type="button"
                      variant={time === slot ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setTime(slot)}
                      disabled={!date}
                      className={
                        time === slot ? 'bg-brand-500 hover:bg-brand-600 text-white' : ''
                      }
                    >
                      {slot}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Datos cliente */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-brand-600" />
                3. Tus datos
              </CardTitle>
              <CardDescription>
                Para confirmarte la cita y mandarte recordatorios.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre completo *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Juan Pérez"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">
                  <Phone className="mr-1 inline h-3.5 w-3.5" />
                  WhatsApp *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+52 555 123 4567"
                  required
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="email">
                  <Mail className="mr-1 inline h-3.5 w-3.5" />
                  Email (opcional)
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="notes">Notas (opcional)</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Algún detalle que debamos saber..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RESUMEN */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Resumen</CardTitle>
              <CardDescription>Revisa antes de confirmar.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs uppercase text-muted-foreground">Servicio</p>
                <p className="font-semibold">{service.name}</p>
                <p className="text-sm text-muted-foreground">
                  {service.duration} min
                </p>
              </div>

              <Separator />

              <div>
                <p className="text-xs uppercase text-muted-foreground">Barbero</p>
                {barber ? (
                  <div className="mt-1 flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-brand-500 text-xs text-white">
                        {barber.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{barber.name}</p>
                      <p className="text-xs text-muted-foreground">{barber.role}</p>
                    </div>
                  </div>
                ) : (
                  <p className="font-semibold">Sin preferencia</p>
                )}
              </div>

              <Separator />

              <div>
                <p className="text-xs uppercase text-muted-foreground">Fecha y hora</p>
                {date && time ? (
                  <p className="font-semibold capitalize">
                    {formatDate(date)}
                    <br />
                    <span className="text-brand-600">{time} hrs</span>
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">Selecciona fecha y hora</p>
                )}
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="text-2xl font-bold text-brand-600">
                  {formatPrice(service.price)}
                </span>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={!isComplete || submitting}
                className="w-full bg-brand-500 hover:bg-brand-600 text-white"
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />
                {submitting ? 'Reservando...' : 'Confirmar cita'}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Pagas en el local · Cancelación gratuita hasta 2 horas antes
              </p>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  )
}
