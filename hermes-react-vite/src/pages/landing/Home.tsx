import { Link } from 'react-router-dom'
import { ArrowRight, Puzzle, Shield, Sparkles, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const features = [
  {
    icon: Zap,
    title: 'Rápido',
    desc: 'Construido sobre Vite y React 19 para máximo rendimiento.',
  },
  {
    icon: Shield,
    title: 'Seguro',
    desc: 'Autenticación robusta con .NET 10 en el backend.',
  },
  {
    icon: Puzzle,
    title: 'Flexible',
    desc: 'Integraciones listas con Angular, React y más.',
  },
]

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-muted/40 to-background">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <Badge variant="secondary" className="gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            Nuevo · v1.0 disponible
          </Badge>
          <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl">
            Mensajería rápida con{' '}
            <span className="text-primary">Hermes</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            La plataforma todo-en-uno para gestionar comunicaciones,
            usuarios y operaciones desde un único panel.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link to="/admin">
                Probar gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#features">Saber más</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Todo lo que necesitas</h2>
          <p className="mt-4 text-muted-foreground">
            Funciones diseñadas para escalar con tu negocio.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="mb-2 grid h-12 w-12 place-items-center rounded-xl bg-muted">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
