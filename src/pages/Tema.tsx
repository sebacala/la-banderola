import { ChevronRight, Share } from 'lucide-react'
import { Cancion } from '../components/Cancion'
import { useHojas } from '../components/Hojas'
import { DiscoFila, FilaTema, Motivo } from '../components/Piezas'
import { canciones, discos, sugerenciasDe } from '../data'
import { href } from '../router'

/** 07 · Página por canción (S1-02-02, US-01.03): llega desde un link compartido. */
export function Tema({ slug }: { slug: string }) {
  const { abrirCompartir } = useHojas()
  const c = canciones.find((x) => x.slug === slug)
  if (!c) {
    return (
      <div className="contenedor vacio">
        <h1 className="h-4xl">No encontramos ese tema</h1>
        <a className="btn btn-primario" href={href.buscar()}>Buscar un tema</a>
      </div>
    )
  }
  const sug = sugerenciasDe(c)
  // «Al terminar el tema empieza la primera sugerencia»
  const cola = [c, ...sug.map((s) => s.cancion)]
  const disco = discos.find((d) => d.id === c.discoId)!

  return (
    <div className="contenedor">
      <nav aria-label="Ubicación">
        <ol className="migas">
          <li><a href={href.inicio}>Inicio</a></li><ChevronRight size={12} aria-hidden />
          <li><a href={href.buscar(disco.titulo)}>Discografía</a></li><ChevronRight size={12} aria-hidden />
          <li><a href={href.buscar(disco.titulo)}>{disco.titulo}</a></li><ChevronRight size={12} aria-hidden />
          <li aria-current="page">{c.titulo}</li>
        </ol>
      </nav>
      <div className="pagina-tema">
        <div style={{ display: 'grid', gap: 8, alignContent: 'start' }}>
          <Cancion cancion={c} formato="pagina" cola={cola} />
          <button type="button" className="btn btn-borde" style={{ margin: '0 20px' }} onClick={() => abrirCompartir(c)}>
            <Share size={15} aria-hidden /> Compartir este tema
          </button>
        </div>
        <div className="pila" style={{ alignContent: 'start', gap: 4 }}>
          <span className="eyebrow solo-esc-blk" style={{ paddingTop: 24 }}>Seguí escuchando</span>
          <h2 className="h-2xl" style={{ marginTop: 8 }}>Si te gustó este, escuchá…</h2>
          <ul className="lista">
            {sug.map((s) => <li key={s.cancion.id}><Motivo>{s.motivo}</Motivo><FilaTema cancion={s.cancion} cola={cola} /></li>)}
          </ul>
          <p className="nota" style={{ margin: '8px 0 24px' }}>Al terminar el tema empieza la primera sugerencia</p>
          <section className="pila" style={{ borderTop: '1px solid var(--border)', paddingTop: 24 }} aria-labelledby="parte-de">
            <h2 id="parte-de" className="h-xl">Es parte de</h2>
            <a href={href.buscar(disco.titulo)} style={{ textDecoration: 'none' }}><DiscoFila disco={disco} /></a>
          </section>
        </div>
      </div>
    </div>
  )
}
