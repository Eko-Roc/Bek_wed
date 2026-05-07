import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './pages/Home'
import Productos from './pages/Productos'
import Servicios from './pages/Servicios'
import Contacto from './pages/Contacto'
import Login from './pages/Login'

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <footer className="footer">
  <p>© 2026 Tecnisolar - Energía Renovable</p>
</footer>

    </div>

    
  )
}


export default App