import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const schedule = [
  { day: 'Lunes – Viernes', hours: '9:00 – 20:00' },
  { day: 'Sábado', hours: '9:00 – 18:00' },
  { day: 'Domingo', hours: 'Cerrado' },
]

export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center">
        <Badge variant="secondary" className="mb-3">Contacto</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Visítanos</h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Estamos en el corazón de la ciudad. Ven a tomarte un café mientras te
          recortamos.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-500/10 text-brand-600">
              <MapPin className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg">Ubicación</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-muted-foreground">
            <p>Av. Reforma 123, Local 4</p>
            <p>Col. Centro, CDMX</p>
            <p>C.P. 06000</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-500/10 text-brand-600">
              <Clock className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg">Horarios</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {schedule.map((s) => (
              <div key={s.day} className="flex justify-between">
                <span className="text-muted-foreground">{s.day}</span>
                <span className="font-medium">{s.hours}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-500/10 text-brand-600">
              <Phone className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg">Contacto directo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <a href="tel:+525551234567" className="flex items-center gap-2 hover:text-brand-600">
              <Phone className="h-4 w-4" /> +52 555 123 4567
            </a>
            <a href="mailto:hola@donpelos.mx" className="flex items-center gap-2 hover:text-brand-600">
              <Mail className="h-4 w-4" /> hola@donpelos.mx
            </a>
            <div className="flex gap-2 pt-2">
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-lg bg-muted text-xs font-bold hover:bg-brand-500 hover:text-white"
              >
                IG
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-lg bg-muted text-xs font-bold hover:bg-brand-500 hover:text-white"
              >
                FB
              </a>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border">
        <div className="grid h-80 place-items-center bg-muted/40 text-sm text-muted-foreground">
          Mapa aquí (Google Maps embed)
        </div>
      </div>
    </div>
  )
}
