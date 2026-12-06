import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { EMPRESA } from '../config'
import BotonWhatsApp from './BotonWhatsApp'

export default function Layout() {
  const { cantidadTotal } = useCart()
  // El botón de ayuda es para las clientas: no se muestra en el panel de administración.
  const enAdmin = useLocation().pathname.startsWith('/admin')

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="header-logo">
          <img src={`${import.meta.env.BASE_URL}logo-tezcanela.png`} alt="Tez Canela" />
        </Link>
        <nav className="header-nav">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
          <NavLink to="/carrito" className="header-carrito">
            Carrito{cantidadTotal > 0 ? ` (${cantidadTotal})` : ''}
          </NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <p>
          {EMPRESA.nombre} — {EMPRESA.eslogan}
        </p>
        <Link to="/admin" className="footer-admin">
          Administración
        </Link>
      </footer>
      {!enAdmin && <BotonWhatsApp />}
    </div>
  )
}
