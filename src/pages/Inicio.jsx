import { Link } from 'react-router-dom'
import Portada from '../components/Portada'

// Primera pestaña: video de la tienda y texto de presentación. El catálogo va aparte.
export default function Inicio() {
  return (
    <div className="pagina-inicio">
      <Portada />
      <div className="inicio-accion">
        <Link to="/catalogo" className="boton boton-primario">
          Ver catálogo
        </Link>
      </div>
    </div>
  )
}
