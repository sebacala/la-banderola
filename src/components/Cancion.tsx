import { ArrowUpRight, LoaderCircle, Pause, Play, RefreshCw } from 'lucide-react'
import type { CSSProperties } from 'react'
import { formatoDuracion, type Cancion as TCancion } from '../data'
import { largoDe, usePlayer, type Estado } from '../player/PlayerContext'

type Props = {
  cancion: TCancion
  formato?: 'fila' | 'pagina'
  /** Lista a la que pertenece (para pasar al siguiente tema al terminar). */
  cola?: TCancion[]
  /** Solo para el playground: muestra un estado fijo sin reproducir. */
  estadoForzado?: Estado
}

const textos: Record<Estado, { accion: string; ayuda: string; boton: string }> = {
  reposo: { accion: 'Escuchar acá', ayuda: 'Sin registro · Vos elegís cuándo empieza', boton: 'Reproducir' },
  cargando: { accion: 'Cargando…', ayuda: 'Conectando con el reproductor', boton: 'Cargando' },
  reproduciendo: { accion: 'Sonando en la web', ayuda: 'Sigue sonando si cambiás de sección', boton: 'Pausar' },
  pausado: { accion: 'En pausa', ayuda: 'Retomá donde lo dejaste', boton: 'Reanudar' },
  error: { accion: 'No se pudo reproducir', ayuda: 'Reintentá o escuchalo en tu app', boton: 'Reintentar' },
}

function Icono({ estado, size }: { estado: Estado; size: number }) {
  if (estado === 'cargando') return <LoaderCircle size={size} className="girando" aria-hidden />
  if (estado === 'reproduciendo') return <Pause size={size} fill="currentColor" aria-hidden />
  if (estado === 'error') return <RefreshCw size={size} aria-hidden />
  return <Play size={size} fill="currentColor" aria-hidden />
}

export function Cancion({ cancion, formato = 'fila', cola, estadoForzado }: Props) {
  const p = usePlayer()
  const estado = estadoForzado ?? p.estadoDe(cancion)
  const t = textos[estado]
  const activa = estado === 'reproduciendo' || estado === 'pausado'

  const onBoton = () => {
    if (estadoForzado) return
    if (estado === 'reposo') p.reproducir(cancion, cola)
    else if (estado === 'reproduciendo') p.pausar()
    else if (estado === 'pausado') p.reanudar()
    else if (estado === 'error') p.reintentar()
  }

  const progreso = p.activa?.id === cancion.id ? Math.min(1, p.posicion / largoDe(cancion)) : 0
  const meta = (
    <span style={{ display: 'inline-flex', gap: 4, flexWrap: 'wrap' }}>
      <span>{cancion.disco}</span>
      {estado === 'error' && formato === 'fila' ? (
        <span style={{ color: 'var(--destructive)' }}>· No se pudo reproducir</span>
      ) : (
        <>
          <span aria-hidden>·</span><span>{cancion.anio}</span>
          <span aria-hidden>·</span><span>{formatoDuracion(cancion.duracion)}</span>
        </>
      )}
    </span>
  )

  const boton = (tam: 'fila' | 'pagina') => {
    const grande = tam === 'pagina'
    const st: CSSProperties = grande
      ? { width: 52, height: 52, borderRadius: 9999, border: 0, background: 'var(--primary)', color: 'var(--primary-foreground)', opacity: estado === 'cargando' ? 0.6 : 1 }
      : { width: 44, height: 44, borderRadius: 'var(--radius-md)', border: 0, background: 'transparent', color: activa ? 'var(--primary)' : 'var(--foreground)', opacity: estado === 'cargando' ? 0.5 : 1 }
    return (
      <button
        type="button"
        onClick={onBoton}
        disabled={estado === 'cargando'}
        aria-label={`${t.boton} «${cancion.titulo}»`}
        style={{ ...st, display: 'grid', placeItems: 'center', cursor: estado === 'cargando' ? 'progress' : 'pointer', flexShrink: 0, transition: 'background .2s, opacity .2s' }}
      >
        <Icono estado={estado} size={grande ? 22 : 18} />
      </button>
    )
  }

  if (formato === 'fila') {
    return (
      <div
        style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '12px 8px', borderRadius: 'var(--radius-md)',
          background: activa ? 'var(--accent)' : 'transparent', transition: 'background .2s ease-out', width: '100%', maxWidth: 340,
        }}
        aria-current={activa ? 'true' : undefined}
      >
        <img src={cancion.portada} alt="" width={52} height={52} style={{ borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500, color: activa ? 'var(--primary)' : 'var(--foreground)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {cancion.titulo}
          </div>
          <div style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: 'var(--muted-foreground)' }}>{meta}</div>
        </div>
        {boton('fila')}
        <span className="sr-only" aria-live="polite">{estado !== 'reposo' ? `${cancion.titulo}: ${t.accion}` : ''}</span>
      </div>
    )
  }

  return (
    <article style={{ display: 'flex', flexDirection: 'column', gap: 20, padding: '24px 20px', width: '100%', maxWidth: 360 }}>
      <img src={cancion.portada} alt={`Portada de ${cancion.disco}`} style={{ width: '100%', aspectRatio: '1', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
      <header style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: 'var(--primary)', textTransform: 'uppercase' }}>La Banderola · Tema</span>
        <h1 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 36, lineHeight: '40px', letterSpacing: '-0.02em', color: 'var(--heading-foreground)' }}>
          {cancion.titulo}
        </h1>
        <div style={{ fontSize: 14, lineHeight: '20px', color: 'var(--muted-foreground)' }}>{meta}</div>
      </header>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {boton('pagina')}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500, color: estado === 'error' ? 'var(--destructive)' : 'var(--foreground)' }}>{t.accion}</div>
          <div style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: 'var(--muted-foreground)' }}>{t.ayuda}</div>
          {activa && (
            <div role="progressbar" aria-label="Progreso del tema" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progreso * 100)}
              style={{ marginTop: 8, height: 4, borderRadius: 4, background: 'var(--accent)' }}>
              <div style={{ height: '100%', width: `${progreso * 100}%`, borderRadius: 4, background: 'var(--primary)', transition: 'width .25s linear' }} />
            </div>
          )}
        </div>
        <span className="sr-only" aria-live="polite">{t.accion}</span>
      </div>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, textTransform: 'uppercase' }}>Escuchar en mi app</span>
        <div style={{ display: 'flex', gap: 8 }}>
          {cancion.enlaces.map((e) => (
            <a key={e.plataforma} href={e.url} target="_blank" rel="noopener noreferrer"
              style={{ flex: 1, display: 'inline-flex', justifyContent: 'center', alignItems: 'center', gap: 4, height: 40, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--card)', fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
              {e.plataforma} <ArrowUpRight size={14} aria-hidden />
            </a>
          ))}
        </div>
      </section>
      <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: 'var(--muted-foreground)' }}>labanderola.uy/temas/{cancion.slug}</span>
    </article>
  )
}
