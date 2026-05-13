export type Service = {
  id: string
  name: string
  description: string
  duration: number
  price: number
}

export type Barber = {
  id: string
  name: string
  role: string
  initials: string
}

export const services: Service[] = [
  {
    id: 'corte-clasico',
    name: 'Corte clásico',
    description: 'Corte tradicional a tijera y máquina, lavado incluido.',
    duration: 30,
    price: 180,
  },
  {
    id: 'corte-barba',
    name: 'Corte + Barba',
    description: 'Corte completo con perfilado y arreglo de barba.',
    duration: 45,
    price: 280,
  },
  {
    id: 'barba',
    name: 'Arreglo de barba',
    description: 'Perfilado, hidratación con toalla caliente y aceite.',
    duration: 25,
    price: 150,
  },
  {
    id: 'fade',
    name: 'Fade premium',
    description: 'Degradado de precisión con detalles a navaja.',
    duration: 50,
    price: 320,
  },
  {
    id: 'nino',
    name: 'Corte para niño',
    description: 'Corte para menores de 12 años, paciencia incluida.',
    duration: 30,
    price: 140,
  },
  {
    id: 'ritual',
    name: 'Ritual completo',
    description: 'Corte + barba + tratamiento facial + masaje capilar.',
    duration: 75,
    price: 450,
  },
]

export const barbers: Barber[] = [
  { id: 'don-pelos', name: 'Don Pelos', role: 'Master Barber · 20 años', initials: 'DP' },
  { id: 'mateo', name: 'Mateo Ramírez', role: 'Especialista en fades', initials: 'MR' },
  { id: 'sofia', name: 'Sofía Vega', role: 'Estilista clásica', initials: 'SV' },
  { id: 'carlos', name: 'Carlos Mendoza', role: 'Barba & afeitado', initials: 'CM' },
]

export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30',
]

export function formatPrice(price: number) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
  }).format(price)
}
