import { ArrowUpRight, LoaderCircle, Pause, Play, RefreshCw, RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { enlacePrincipal, formatoDuracion, seleccion } from '../data'
import { usePlayer } from '../player/PlayerContext'
import { href } from '../router'

/**
 * Reproductor persistente (P3) y cierre de la selección (P4).
 * Vive fuera de las rutas: la música sigue al navegar (CT-2).
 */
export function Reproductor() {
  const p = usePlayer()
  const total = seleccion.items.length
  const actual = p.activa ?? seleccion.items[0]
  const n = (p.indice >= 0 ? p.indice : 0) + 1
  const progreso = p.activa && p.estado ? Math.min(1, p.posicion / actual.duracion) : p.finalizado ? 1 : 0

  if (p.finalizado) {
    return (
      <section className="fin reproductor" aria-labelledby="fin-titulo">
        <div className="contenedor">
          <div>
            <span className="eyebrow">Selección finalizada · {String(total).padStart(2, '0')}/{String(total).padStart(2, '0')}</span>
            <h2 id="fin-titulo">Esto es solo el comienzo.</h2>
            <p>Llegaste al final de la selección. Seguí a la banda o descubrí el disco.</p>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <button className="btn btn-primario" type="button" onClick={() => p.reproducir(seleccion.items[0], seleccion.items)}>
              <RotateCcw size={16} aria-hidden /> Volver a escuchar
            </button>
            <div className="acciones">
              <a className="btn btn-borde" href={enlacePrincipal.url} target="_blank" rel="noopener noreferrer">Seguir en {enlacePrincipal.plataforma} <ArrowUpRight size={14} aria-hidden /></a>
              <a className="btn btn-borde" href={href.banda}>Conocer la banda</a>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const estado = p.activa ? p.estado : null
  const eyebrow =
    estado === 'cargando' ? 'Cargando…'
    : estado === 'reproduciendo' ? `Escuchando · ${String(n).padStart(2, '0')}/${String(total).padStart(2, '0')}`
    : estado === 'pausado' ? `En pausa · ${String(n).padStart(2, '0')}/${String(total).padStart(2, '0')}`
    : estado === 'error' ? 'No se pudo reproducir'
    : 'Listo para escuchar'

  const principal = () => {
    if (!p.activa) p.reproducir(seleccion.items[0], seleccion.items)
    else if (estado === 'reproduciendo') p.pausar()
    else if (estado === 'pausado') p.reanudar()
    else if (estado === 'error') p.reintentar()
  }
  const etiqueta = estado === 'reproduciendo' ? 'Pausar' : estado === 'pausado' ? 'Reanudar' : estado === 'error' ? 'Reintentar' : estado === 'cargando' ? 'Cargando' : 'Reproducir la selección'

  return (
    <section className="reproductor" aria-label="Reproductor">
      <div className="contenedor">
        <div className="rep-tema">
          <img src={actual.portada} alt="" />
          <div style={{ minWidth: 0 }}>
            <div className="eyebrow" style={estado === 'error' ? { color: 'var(--destructive)' } : undefined}>{eyebrow}</div>
            <div className="t"><a href={href.tema(actual.slug)} style={{ textDecoration: 'none' }}>{actual.titulo}</a></div>
            <div className="s">{actual.disco} · {actual.anio}</div>
          </div>
        </div>

        <div className="rep-controles">
          {estado === 'error' && (
            <div className="rep-error" role="alert">
              <span>El reproductor no respondió.</span>
              <a className="link" href={actual.enlaces[0].url} target="_blank" rel="noopener noreferrer">Abrir en {actual.enlaces[0].plataforma} <ArrowUpRight size={13} aria-hidden /></a>
            </div>
          )}
          <div className="rep-botones">
            <button className="icono-btn" type="button" onClick={p.anterior} disabled={!p.activa || p.indice <= 0 && p.posicion <= 3} aria-label="Tema anterior"><SkipBack size={18} aria-hidden /></button>
            <button className="boton-play" type="button" onClick={principal} disabled={estado === 'cargando'} aria-label={etiqueta}>
              {estado === 'cargando' ? <LoaderCircle size={22} className="girando" aria-hidden />
                : estado === 'reproduciendo' ? <Pause size={22} fill="currentColor" aria-hidden />
                : estado === 'error' ? <RefreshCw size={22} aria-hidden />
                : <Play size={22} fill="currentColor" aria-hidden />}
            </button>
            <button className="icono-btn" type="button" onClick={p.siguiente} disabled={!p.activa || p.indice >= total - 1} aria-label="Tema siguiente"><SkipForward size={18} aria-hidden /></button>
          </div>
          <div>
            <div className="barra" role="progressbar" aria-label="Progreso del tema" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progreso * 100)}>
              <div style={{ width: `${progreso * 100}%` }} />
            </div>
            <div className="tiempos">
              <span>{p.activa ? formatoDuracion(p.posicion) : '0:00'}</span>
              <span>{p.activa ? formatoDuracion(actual.duracion) : '—:—'}</span>
            </div>
          </div>
          <span className="rep-ayuda">{p.activa ? 'Tu escucha continúa al recorrer este sitio.' : 'Vos elegís cuándo empieza la música.'}</span>
        </div>
        <span className="sr-only" aria-live="polite">{p.activa && estado ? `${actual.titulo}: ${eyebrow}` : ''}</span>
      </div>
    </section>
  )
}
