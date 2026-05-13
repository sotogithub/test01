import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  CalendarCheck,
  Clock,
  MapPin,
  Quote,
  Scissors,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { barbers, formatPrice, services } from '@/data/barbershop'

const stats = [
  { value: '15+', label: 'Años de experiencia', icon: Award },
  { value: '8K', label: 'Clientes felices', icon: Users },
  { value: '4.9', label: 'Calificación promedio', icon: Star },
]

const testimonials = [
  {
    name: 'Andrés López',
    text: 'El mejor corte de fade de la ciudad. Mateo es un crack — atención puntual y resultado impecable.',
    rating: 5,
  },
  {
    name: 'Roberto Sánchez',
    text: 'Don Pelos lleva cortándome el pelo desde hace 5 años. Calidad consistente y muy buen ambiente.',
    rating: 5,
  },
  {
    name: 'Diego Hernández',
    text: 'El ritual completo vale cada peso. Salí renovado y oliendo increíble. Súper recomendado.',
    rating: 5,
  },
]

export default function Home() {
  const featured = services.slice(0, 3)

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(217,119,6,0.18),transparent_50%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <Badge className="gap-1.5 border-brand-500/30 bg-brand-500/10 text-brand-300 hover:bg-brand-500/15">
              <Sparkles className="h-3.5 w-3.5" />
              Reserva online disponible 24/7
            </Badge>
            <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Estilo clásico,
              <br />
              <span className="text-brand-400">manos expertas.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-zinc-300">
              En <strong className="text-white">Don Pelos Barber Shop</strong> combinamos la
              tradición de la barbería de toda la vida con técnicas modernas. Tu mejor versión
              te espera.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button size="lg" asChild className="bg-brand-500 hover:bg-brand-600 text-white">
                <Link to="/reservar">
                  <CalendarCheck className="mr-2 h-4 w-4" />
                  Reservar mi cita
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-zinc-700 bg-transparent text-white hover:bg-zinc-800 hover:text-white"
              >
                <Link to="/servicios">
                  Ver servicios
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6">
              {stats.map(({ value, label, icon: Icon }) => (
                <div key={label} className="border-l border-zinc-700 pl-4">
                  <Icon className="mb-2 h-5 w-5 text-brand-400" />
                  <div className="text-2xl font-bold">{value}</div>
                  <div className="text-xs text-zinc-400">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand-500/20 to-zinc-800 p-8 ring-1 ring-zinc-700">
              <div className="grid h-full place-items-center rounded-2xl border-2 border-dashed border-zinc-700">
                <div className="text-center">
                  <Scissors className="mx-auto h-16 w-16 text-brand-400" />
                  <p className="mt-4 text-sm text-zinc-400">
                    Imagen del local o foto del equipo
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-5 text-zinc-900 shadow-2xl ring-1 ring-zinc-200">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-500 text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Próximo horario</p>
                  <p className="text-sm font-semibold">Hoy 10:30 disponible</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS DESTACADOS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="mb-3">Nuestros servicios</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Servicios pensados para ti
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Del corte clásico al ritual completo, cada experiencia está diseñada para que
              salgas renovado.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/servicios">
              Ver todos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((s) => (
            <Card key={s.id} className="group transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardHeader>
                <div className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-brand-500/10 text-brand-600">
                  <Scissors className="h-5 w-5" />
                </div>
                <CardTitle>{s.name}</CardTitle>
                <CardDescription>{s.description}</CardDescription>
              </CardHeader>
              <CardContent>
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
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* EQUIPO */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <Badge variant="secondary" className="mb-3">Conoce al equipo</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Barberos con oficio
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
              Profesionales con años de experiencia, listos para darte el corte que mereces.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {barbers.map((b) => (
              <Card key={b.id} className="text-center">
                <CardContent className="pt-6">
                  <Avatar className="mx-auto h-20 w-20">
                    <AvatarFallback className="bg-brand-500 text-xl text-white">
                      {b.initials}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 font-semibold">{b.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{b.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <Badge variant="secondary" className="mb-3">Testimonios</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <CardContent className="pt-6">
                <Quote className="h-6 w-6 text-brand-500" />
                <p className="mt-4 text-sm text-muted-foreground">"{t.text}"</p>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <div className="flex">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brand-400 text-brand-400" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t bg-zinc-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            ¿Listo para tu próximo corte?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-300">
            Reserva en menos de un minuto. Te confirmamos por WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" asChild className="bg-brand-500 hover:bg-brand-600 text-white">
              <Link to="/reservar">
                <CalendarCheck className="mr-2 h-4 w-4" />
                Reservar ahora
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-zinc-700 bg-transparent text-white hover:bg-zinc-800 hover:text-white"
            >
              <Link to="/contacto">
                <MapPin className="mr-2 h-4 w-4" />
                Cómo llegar
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
