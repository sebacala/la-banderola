import { ArrowUpRight, LoaderCircle, Pause, Play, RefreshCw, SkipForward } from 'lucide-react'
import { formatoDuracion } from '../data'
import { largoDe, usePlayer } from '../player/PlayerContext'
import { href } from '../router'

/**
 * Mini reproductor persistente. Las pantallas no lo dibujan, pero la nota de «Empezá por acá»
 * promete que la música «sigue sonando al cambiar de sección»: este es su soporte.
 * Aparece solo cuando hay algo sonando (sin reproducción automática).
 */
export function Reproductor() {
  const p = usePlayer()
  if (!p.activa || (!p.estado && !p.finalizado)) return null
  const c = p.activa
  const estado = p.estado
  const progreso = estado ? Math.min(1, p.posicion / largoDe(c)) : 1
  const sub =
    p.finalizado ? 'Terminó la lista'
    : estado === 'cargando' ? 'Cargando…'
    : estado === 'error' ? 'No se pudo reproducir'
    : `${estado === 'pausado' ? 'En pausa' : 'Fragmento'} · ${formatoDuracion(p.posicion)} / ${formatoDuracion(largoDe(c))}`

  const principal = () => {
    if (p.finalizado) p.reproducir(p.cola[0] ?? c, p.cola)
    else if (estado === 'reproduciendo') p.pausar()
    else if (estado === 'pausado') p.reanudar()
    else if (estado === 'error') p.reintentar()
  }
  const etiqueta = p.finalizado ? 'Volver a escuchar' : estado === 'reproduciendo' ? 'Pausar' : estado === 'pausado' ? 'Reanudar' : estado === 'error' ? 'Reintentar' : 'Cargando'

  return (
    <section className="mini" aria-label="Reproductor">
      <div className="contenedor">
        <div className="barra" aria-hidden><div style={{ width: `${progreso * 100}%` }} /></div>
        <img src={c.portada} alt="" />
        <div className="info">
          <a className="t" href={href.tema(c.slug)}>{c.titulo}</a>
          <span className={`s ${estado === 'error' ? 'error' : ''}`}>{sub}</span>
        </div>
        {estado === 'error' && (
          <a className="link solo-escritorio" href={c.enlaces[0].url} target="_blank" rel="noopener noreferrer">Abrir en {c.enlaces[0].plataforma} <ArrowUpRight size={13} aria-hidden /></a>
        )}
        <button type="button" className="play" onClick={principal} disabled={estado === 'cargando'} aria-label={etiqueta}>
          {estado === 'cargando' ? <LoaderCircle size={20} className="girando" aria-hidden />
            : estado === 'reproduciendo' ? <Pause size={20} fill="currentColor" aria-hidden />
            : estado === 'error' ? <RefreshCw size={20} aria-hidden />
            : <Play size={20} fill="currentColor" aria-hidden />}
        </button>
        <button type="button" className="icono-btn" onClick={p.siguiente} disabled={p.finalizado || p.indice < 0 || p.indice >= p.cola.length - 1} aria-label="Tema siguiente">
          <SkipForward size={18} aria-hidden />
        </button>
        <span className="sr-only" aria-live="polite">{`${c.titulo}: ${sub}`}</span>
      </div>
    </section>
  )
}
