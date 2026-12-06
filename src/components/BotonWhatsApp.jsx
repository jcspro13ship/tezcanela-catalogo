import { EMPRESA, WHATSAPP_NUMBER } from '../config'

const MENSAJE = `Hola ${EMPRESA.nombre}, estoy viendo el catálogo y necesito ayuda.`

// Botón flotante de ayuda: siempre visible, abre el chat de WhatsApp de la tienda.
export default function BotonWhatsApp() {
  return (
    <a
      className="whatsapp-flotante"
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MENSAJE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      title="¿Necesitas ayuda? Escríbenos"
    >
      <svg viewBox="0 0 32 32" width="32" height="32" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C8.87 3 3.04 8.82 3.04 15.98c0 2.29.6 4.52 1.74 6.49L3 29l6.69-1.75a13 13 0 0 0 6.35 1.62h.01c7.16 0 12.99-5.82 13-12.98A12.92 12.92 0 0 0 25.24 6.8 12.9 12.9 0 0 0 16.04 3Zm0 23.68h-.01a10.8 10.8 0 0 1-5.5-1.5l-.39-.24-3.97 1.04 1.06-3.87-.26-.4a10.74 10.74 0 0 1-1.65-5.73c0-5.95 4.85-10.79 10.8-10.79 2.89 0 5.6 1.13 7.64 3.17a10.72 10.72 0 0 1 3.16 7.63c0 5.95-4.85 10.79-10.88 10.69Zm5.92-8.08c-.32-.16-1.92-.95-2.22-1.05-.3-.11-.51-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.61-1.61-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.14.32-.38.49-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.72 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.92-.79 2.19-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z" />
      </svg>
    </a>
  )
}
