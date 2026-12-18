import { Check, CornerDownRight, Info, LoaderCircle, Pause, Play, RefreshCw, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { enlacesOficiales, formatoDuracion, seleccion, valores, video, type Cancion, type Disco, type Enlace } from '../data'
import { usePlayer, type Estado } from '../player/PlayerContext'
import { registrar } from '../lib/medicion'
import { href } from '../router'

/* ENT-10 · Enlace oficial / Botón */
export function BotonSeguir({ enlace, principal }: { enlace: Enlace; principal?: boolean }) {
  return (
    <div>
      <a className={`btn btn-bloque ${principal ? 'btn-primario' : 'btn-secundario'}`} href={enlace.url} target="_blank" rel="noopener noreferrer"
        onClick={() => void registrar('clic_seguir', 'enlace', enlace.id)}>
        {enlace.texto}
      </a>
      <div className="oficial"><Check size={13} aria-hidden /> Cuenta oficial en <b>{enlace.plataforma}</b></div>
    </div>
  )
}

/** Bloque «Seguir» del pie de cada pantalla (US-01.05). */
/** `todas`: siempre las tres cuentas. `ancho`: en escritorio muestra las tres en fila y en móvil solo la principal + «Ver todas». */
export function BloqueSeguir({ titulo, bajada, todas, verTodas, ancho }: { titulo: string; bajada?: string; todas?: boolean; verTodas?: () => void; ancho?: boolean }) {
  const lista = todas || ancho ? enlacesOficiales : enlacesOficiales.slice(0, 1)
  return (
    <section className={`seguir ${ancho ? 'ancho' : ''}`} aria-label={titulo}>
      <div className="pila" style={{ gap: 6 }}>
        <h2 className="h-3xl">{titulo}</h2>
        {bajada && <p className="texto-sm">{bajada}</p>}
      </div>
      <div className="botones">
        {lista.map((e, i) => (
          <div key={e.plataforma} className={ancho && !todas && i > 0 ? 'solo-esc-blk' : undefined}><BotonSeguir enlace={e} principal={i === 0} /></div>
        ))}
        {verTodas && <button type="button" className={`link ${ancho ? 'solo-mov-blk' : ''}`} style={{ justifySelf: 'start' }} onClick={verTodas}>Ver todas las plataformas</button>}
      </div>
    </section>
  )
}

export function AvisoFragmentos({ children = 'Sin registro solo suenan fragmentos de 30 s de cada tema.' }: { children?: string }) {
  return <p className="aviso"><Info size={15} aria-hidden /><span>{children}</span></p>
}

const textoEstado: Partial<Record<Estado, string>> = { cargando: 'Cargando…', reproduciendo: 'Escuchando', pausado: 'En pausa', error: 'No se pudo reproducir · tocá para reintentar' }

/* ENT-04 · Canción/Tema en formato fila (con número opcional y motivo de sugerencia). */
export function FilaTema({ cancion: c, numero, cola }: { cancion: Cancion; numero?: number; cola: Cancion[] }) {
  const p = usePlayer()
  const estado = p.estadoDe(c)
  const activa = estado === 'reproduciendo' || estado === 'pausado'
  const accion = () => {
    if (estado === 'reproduciendo') p.pausar()
    else if (estado === 'pausado') p.reanudar()
    else if (estado === 'error') p.reintentar()
    else p.reproducir(c, cola)
  }
  const etiqueta = { reposo: 'Reproducir', cargando: 'Cargando', reproduciendo: 'Pausar', pausado: 'Reanudar', error: 'Reintentar' }[estado]
  return (
    <div className="fila" data-activa={activa}>
      {numero !== undefined && <span className="num">{String(numero).padStart(2, '0')}</span>}
      <img src={c.portada} alt="" />
      <div className="info">
        <a className="titulo" href={href.tema(c.slug)}>{c.titulo}</a>
        <div className="meta">{c.disco} · {c.anio} · {formatoDuracion(c.duracion)}</div>
        {textoEstado[estado] && <div className={`estado ${estado === 'error' ? 'error' : ''}`}>{textoEstado[estado]}</div>}
      </div>
      <button className="icono-btn" type="button" onClick={accion} disabled={estado === 'cargando'} aria-label={`${etiqueta} «${c.titulo}»`}>
        {estado === 'cargando' ? <LoaderCircle size={18} className="girando" aria-hidden />
          : estado === 'reproduciendo' ? <Pause size={18} fill="currentColor" aria-hidden />
          : estado === 'error' ? <RefreshCw size={18} aria-hidden />
          : <Play size={18} aria-hidden />}
      </button>
    </div>
  )
}

export function Motivo({ children }: { children: string }) {
  return <div className="motivo"><CornerDownRight size={13} aria-hidden />{children}</div>
}

export function DiscoFila({ disco, detalle }: { disco: Disco; detalle?: string }) {
  return (
    <div className="disco">
      <img src={disco.portada} alt="" />
      <div><b>{disco.titulo}</b><span>{detalle ?? `${disco.tipo} · ${disco.anio}`}</span></div>
    </div>
  )
}

/* ENT-05 · Selección/Lista «Empezá por acá» (S1-02-01 ★) */
export function ListaSeleccion({ titulo = 'h2' }: { titulo?: 'h1' | 'h2' }) {
  const p = usePlayer()
  const T = titulo
  // T02 · escenario E3: si la selección no está publicada o no tiene entre 4 y 6 temas, la sección no se muestra.
  if (!seleccion.visible) return null
  return (
    <section className="pila" aria-labelledby="sel-titulo">
      <div className="lista-cabecera"><span className="eyebrow">La selección</span><span>{String(seleccion.items.length).padStart(2, '0')} temas</span></div>
      <T id="sel-titulo" className={titulo === 'h1' ? 'h-4xl' : 'h-3xl'}>{seleccion.nombre}</T>
      <p className="texto-sm">{seleccion.descripcion}</p>
      <button type="button" className="btn btn-primario btn-bloque" onClick={() => p.reproducir(seleccion.items[0], seleccion.items)}>
        <Play size={15} aria-hidden /> Escuchar selección
      </button>
      <p className="continua"><RefreshCw size={13} aria-hidden />Reproducción continua: al terminar un tema empieza el siguiente y sigue sonando al cambiar de sección.</p>
      <ol className="lista">
        {seleccion.items.map((c, i) => <li key={c.id}><FilaTema cancion={c} numero={i + 1} cola={seleccion.items} /></li>)}
      </ol>
      {seleccion.aviso && <AvisoFragmentos />}
    </section>
  )
}

/* ENT-08 · Valor/Frase «En qué creemos» (S1-01-02) */
export function Valores() {
  return (
    <section className="pila" aria-labelledby="valores-t">
      <span className="eyebrow">Escrito por la banda</span>
      <h2 id="valores-t" className="h-2xl">En qué creemos</h2>
      <ol className="valores">
        {valores.map((v, i) => <li key={v}><b aria-hidden>{String(i + 1).padStart(2, '0')}</b><span>{v}</span></li>)}
      </ol>
    </section>
  )
}

const subtitulos = ['Somos La Banderola.', 'Cuatro amigos de Montevideo.', 'Canciones de barrio para cantar fuerte.', 'Y escuchar despacio.']
const VELOCIDAD = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('rapido') ? 10 : 1

/* ENT-11 · Video de presentación (S1-01-03): ≤ 30 s, con subtítulos y sin sonido automático. */
export function VideoPresentacion({ titulo = 'h2' }: { titulo?: 'h2' | 'h3' }) {
  const p = usePlayer()
  const [estado, setEstado] = useState<'poster' | 'reproduciendo' | 'terminado'>('poster')
  const [t, setT] = useState(0)
  const T = titulo
  useEffect(() => {
    if (estado !== 'reproduciendo') return
    const id = setInterval(() => setT((x) => x + 0.25 * VELOCIDAD), 250)
    return () => clearInterval(id)
  }, [estado])
  useEffect(() => { if (t >= video.duracion) setEstado('terminado') }, [t])
  const ver = () => {
    if (p.estado === 'reproduciendo') p.pausar() // nunca dos sonidos a la vez
    setT(0); setEstado('reproduciendo')
    void registrar('ver_video', 'video', video.id)
  }

  return (
    <section className="pila" aria-labelledby="video-t">
      <span className="eyebrow">Conocé a la banda</span>
      <T id="video-t" className="h-2xl">{video.titulo}</T>
      <div className="video">
        {estado !== 'terminado' && <div className="chips"><span>CC</span><span>Sin sonido</span></div>}
        {estado === 'poster' && (
          <>
            <div style={{ display: 'grid', justifyItems: 'center' }}>
              <button type="button" className="play" onClick={ver} aria-label="Ver el video de presentación (28 s, con subtítulos)"><Play size={22} fill="currentColor" aria-hidden /></button>
              <span className="poster">póster · imagen fija</span>
            </div>
            <div className="pie-video"><div style={{ textTransform: 'uppercase' }}>Conocé a la banda</div><div>0:{String(video.duracion).padStart(2, '0')}</div></div>
          </>
        )}
        {estado === 'reproduciendo' && (
          <>
            <button type="button" className="play" onClick={() => setEstado('poster')} aria-label="Detener el video"><Pause size={22} fill="currentColor" aria-hidden /></button>
            <div className="subtitulo" aria-live="polite"><span>{subtitulos[Math.min(subtitulos.length - 1, Math.floor((t / video.duracion) * subtitulos.length))]}</span></div>
            <div className="barra-video" aria-hidden><div style={{ width: `${(t / video.duracion) * 100}%` }} /></div>
          </>
        )}
        {estado === 'terminado' && (
          <div className="fin-video">
            <h3>¿Te gustó?</h3>
            <p>Seguí escuchando o seguinos para no perderte nada.</p>
            <button type="button" className="btn btn-primario" onClick={() => p.reproducir(seleccion.items[0], seleccion.items)}><Play size={15} aria-hidden /> Escuchar «{seleccion.nombre}»</button>
            <a className="btn btn-borde" href={enlacesOficiales[0].url} target="_blank" rel="noopener noreferrer" onClick={() => void registrar('clic_seguir', 'enlace', enlacesOficiales[0].id)}>{enlacesOficiales[0].texto}</a>
            <button type="button" className="link" style={{ color: '#fff', justifySelf: 'center' }} onClick={ver}><RotateCcw size={14} aria-hidden /> Volver a ver</button>
          </div>
        )}
      </div>
      <p className="nota">Subtítulos activados · sin sonido automático · se reproduce dentro de la web</p>
    </section>
  )
}
