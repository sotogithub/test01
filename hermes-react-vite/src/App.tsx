import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingLayout from './layouts/LandingLayout'
import AdminLayout from './layouts/AdminLayout'
import Home from './pages/landing/Home'
import Dashboard from './pages/admin/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LandingLayout />}>
          <Route index element={<Home />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
