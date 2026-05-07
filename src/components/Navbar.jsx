import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">

      <h2>Tecnisolar</h2>

      <div>
        <Link to="/">Inicio</Link>

        <Link to="/productos">Productos</Link>

        <Link to="/servicios">Servicios</Link>

        <Link to="/contacto">Contacto</Link>

        <Link to="/login">Login</Link>
      </div>

    </nav>
  )
}

export default Navbar