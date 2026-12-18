import { ArrowUpRight, Disc3, Play } from 'lucide-react'
import { Seleccion } from '../components/Seleccion'
import { enlacePrincipal, seleccion } from '../data'
import { usePlayer } from '../player/PlayerContext'
import { href } from '../router'

/** P1 · Llegar a la web + P2 · Encontrar los temas destacados (US-01.02). */
export function Musica() {
  const p = usePlayer()
  const destacada = seleccion.items[0]
  const disco = p.activa ?? destacada

  return (
    <div className="contenedor musica">
      <div>
        <span className="eyebrow">Banda uruguaya / Música</span>
        <h1 className="titulo-xl">Temas<br />destacados</h1>
        <p className="bajada">{seleccion.descripcion}</p>
        <button className="btn btn-primario btn-bloque auto-escritorio" type="button" onClick={() => p.reproducir(destacada, seleccion.items)}>
          <Play size={15} aria-hidden /> Escuchar selección
        </button>
        <p className="nota">Sin registro · El audio empieza cuando vos elegís.</p>
        <div className="disco-destacado">
          <img src={destacada.portada} alt={`Portada de ${destacada.disco}`} />
          <div>
            <h3>{destacada.disco}</h3>
            <p>Arte y disco de ejemplo. Una primera puerta a la selección.</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
        <Seleccion />
        <section aria-labelledby="sigue">
          <span id="sigue" className="etiqueta-seccion">Que no quede acá</span>
          <div className="acciones">
            <a className="btn btn-borde" href={enlacePrincipal.url} target="_blank" rel="noopener noreferrer">Seguir en plataforma</a>
            <a className="btn btn-borde" href={href.banda}>Conocer la banda</a>
          </div>
          <p style={{ margin: '14px 0 0' }}>
            <a className="link" href={disco.enlaces[0].url} target="_blank" rel="noopener noreferrer">
              <Disc3 size={15} aria-hidden /> Ver disco: {disco.disco} <ArrowUpRight size={13} aria-hidden />
            </a>
          </p>
        </section>
      </div>
    </div>
  )
}
