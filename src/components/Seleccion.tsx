import { LoaderCircle, Pause, Play, RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { seleccion, type Cancion } from '../data'
import { usePlayer, type Estado } from '../player/PlayerContext'
import { href } from '../router'

const textoEstado: Partial<Record<Estado, string>> = {
  cargando: 'Cargando…',
  reproduciendo: 'Escuchando',
  pausado: 'En pausa',
  error: 'No se pudo reproducir',
}

function Item({ c }: { c: Cancion }) {
  const p = usePlayer()
  const estado = p.estadoDe(c)
  const finalizada = p.finalizado && p.activa?.id === c.id
  const activa = estado === 'reproduciendo' || estado === 'pausado' || finalizada

  const accion = () => {
    if (estado === 'reproduciendo') p.pausar()
    else if (estado === 'pausado') p.reanudar()
    else if (estado === 'error') p.reintentar()
    else p.reproducir(c, seleccion.items)
  }
  const etiqueta = { reposo: 'Reproducir', cargando: 'Cargando', reproduciendo: 'Pausar', pausado: 'Reanudar', error: 'Reintentar' }[estado]

  return (
    <li className="item" data-activa={activa}>
      <span className="orden">{String(c.orden).padStart(2, '0')}</span>
      <img src={c.portada} alt="" />
      <div className="info">
        <a className="titulo" href={href.tema(c.slug)}>{c.titulo}</a>
        <div className="meta">{c.disco} · {c.anio}</div>
        {textoEstado[estado] && <div className={`estado ${estado === 'error' ? 'error' : ''}`}>{textoEstado[estado]}</div>}
        {finalizada && <div className="estado">Último tema · finalizado</div>}
        {estado === 'reposo' && !finalizada && c.id === seleccion.destacadaId && <span className="chip">Para empezar</span>}
      </div>
      <button className="icono-btn" type="button" onClick={accion} disabled={estado === 'cargando'} aria-label={`${etiqueta} «${c.titulo}»`}>
        {estado === 'cargando' ? <LoaderCircle size={18} className="girando" aria-hidden />
          : estado === 'reproduciendo' ? <Pause size={18} fill="currentColor" aria-hidden />
          : estado === 'error' ? <RefreshCw size={18} aria-hidden />
          : <Play size={18} aria-hidden />}
      </button>
    </li>
  )
}

/** Sección «La selección» (P2). Muestra un skeleton al cargar y se oculta si está vacía. */
export function Seleccion() {
  const [cargando, setCargando] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setCargando(false), 600) // simula la carga de la lista (P2 · Carga de lista)
    return () => clearTimeout(t)
  }, [])

  if (!cargando && seleccion.items.length === 0) return null // P2 · lista vacía → se oculta la sección

  return (
    <section aria-labelledby="sel-titulo" aria-busy={cargando}>
      <div className="lista-cabecera">
        <span id="sel-titulo" className="etiqueta-seccion">La selección</span>
        <span>{String(seleccion.items.length).padStart(2, '0')} temas</span>
      </div>
      {cargando ? (
        <ul className="lista" aria-label="Cargando la selección">
          {seleccion.items.map((c) => (
            <li key={c.id} className="item">
              <div className="skeleton" style={{ width: 46, height: 46 }} />
              <div style={{ flex: 1, display: 'grid', gap: 6 }}>
                <div className="skeleton" style={{ width: '55%', height: 14 }} />
                <div className="skeleton" style={{ width: '35%', height: 10 }} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ol className="lista">
          {seleccion.items.map((c) => <Item key={c.id} c={c} />)}
        </ol>
      )}
      <p className="nota">Selección de ejemplo · por confirmar con la banda</p>
    </section>
  )
}
