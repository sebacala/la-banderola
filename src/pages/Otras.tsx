import { ArrowLeft } from 'lucide-react'
import { Cancion } from '../components/Cancion'
import { canciones, seleccion } from '../data'
import { href } from '../router'

/** Página por canción (S1-02-02): link propio y compartible. */
export function Tema({ slug }: { slug: string }) {
  const c = canciones.find((x) => x.slug === slug)
  if (!c) return <NoEncontrado />
  return (
    <div className="contenedor" style={{ padding: '16px 20px 40px', display: 'grid', justifyItems: 'center' }}>
      <a className="link" href={href.musica} style={{ justifySelf: 'start' }}><ArrowLeft size={14} aria-hidden /> Volver a la selección</a>
      <Cancion cancion={c} formato="pagina" cola={seleccion.items} />
    </div>
  )
}

/** Destino de «Conocer la banda» (US-01.01, se diseña en otro ticket). */
export function Banda() {
  return (
    <div className="contenedor" style={{ padding: '40px 20px 64px', maxWidth: 720 }}>
      <span className="eyebrow">La banda</span>
      <h1 className="titulo-xl" style={{ fontSize: 56 }}>Rock rioplatense hecho en casa</h1>
      <p className="bajada" style={{ maxWidth: 560 }}>
        Texto de relleno: la presentación de La Banderola se trabaja en US-01.01. La música sigue sonando
        mientras recorrés esta sección.
      </p>
      <a className="btn btn-borde" href={href.musica}>Volver a la música</a>
    </div>
  )
}

function NoEncontrado() {
  return (
    <div className="contenedor" style={{ padding: '40px 20px' }}>
      <h1 className="titulo-xl" style={{ fontSize: 48 }}>No encontramos ese tema</h1>
      <a className="btn btn-borde" href={href.musica}>Ir a la selección</a>
    </div>
  )
}
