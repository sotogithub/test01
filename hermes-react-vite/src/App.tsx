import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import LandingLayout from './layouts/LandingLayout'
import AdminLayout from './layouts/AdminLayout'
import Home from './pages/landing/Home'
import Services from './pages/landing/Services'
import Booking from './pages/landing/Booking'
import Contact from './pages/landing/Contact'
import Dashboard from './pages/admin/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LandingLayout />}>
          <Route index element={<Home />} />
          <Route path="servicios" element={<Services />} />
          <Route path="reservar" element={<Booking />} />
          <Route path="contacto" element={<Contact />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
      <Toaster richColors position="top-right" />
    </BrowserRouter>
  )
}

export default App
