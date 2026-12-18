/* eslint-disable react-refresh/only-export-components */
import { Check, Copy, MessageCircle, Sparkles } from 'lucide-react'
import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { banda, enlacesOficiales, urlTema, type Cancion } from '../data'
import { BotonSeguir } from './Piezas'
import { registrarCompartir } from '../lib/medicion'

type Abierta = { tipo: 'seguir' } | { tipo: 'compartir'; cancion: Cancion } | null
type Ctx = { abrirSeguir: () => void; abrirCompartir: (c: Cancion) => void; cerrar: () => void }
const HojasCtx = createContext<Ctx | null>(null)

export function useHojas() {
  const c = useContext(HojasCtx)
  if (!c) throw new Error('useHojas fuera de HojasProvider')
  return c
}

export function HojasProvider({ children }: { children: ReactNode }) {
  const [abierta, setAbierta] = useState<Abierta>(null)
  const disparador = useRef<HTMLElement | null>(null)
  const abrir = (a: Abierta) => {
    disparador.current = document.activeElement as HTMLElement
    setAbierta(a)
  }
  const cerrar = () => {
    setAbierta(null)
    // Devuelve el foco al botón que abrió la hoja (nota de entrega 08/10).
    requestAnimationFrame(() => disparador.current?.focus())
  }
  return (
    <HojasCtx.Provider value={{ abrirSeguir: () => abrir({ tipo: 'seguir' }), abrirCompartir: (c) => abrir({ tipo: 'compartir', cancion: c }), cerrar }}>
      {children}
      {abierta?.tipo === 'seguir' && <HojaSeguir onCerrar={cerrar} />}
      {abierta?.tipo === 'compartir' && <HojaCompartir cancion={abierta.cancion} onCerrar={cerrar} />}
    </HojasCtx.Provider>
  )
}

/** Diálogo modal tipo hoja: enfoca el título, mantiene el foco adentro y cierra con Escape o Cancelar. */
function Hoja({ titulo, bajada, onCerrar, children }: { titulo: string; bajada: string; onCerrar: () => void; children: ReactNode }) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  const h = useRef<HTMLHeadingElement>(null)
  const cerrarRef = useRef(onCerrar)
  useEffect(() => { cerrarRef.current = onCerrar })

  useEffect(() => {
    h.current?.focus()
    const previo = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); cerrarRef.current() }
      if (e.key !== 'Tab' || !ref.current) return
      const foco = ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      if (!foco.length) return
      const primero = foco[0], ultimo = foco[foco.length - 1]
      if (e.shiftKey && (document.activeElement === primero || document.activeElement === h.current)) { e.preventDefault(); ultimo.focus() }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = previo }
  }, [])

  return (
    <div className="velo" onMouseDown={(e) => { if (e.target === e.currentTarget) onCerrar() }}>
      <div ref={ref} className="hoja" role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`}>
        <span className="agarre" aria-hidden />
        <div>
          <h2 ref={h} id={`${id}-t`} className="h-2xl" tabIndex={-1}>{titulo}</h2>
          <p id={`${id}-d`} className="texto" style={{ marginTop: 4 }}>{bajada}</p>
        </div>
        {children}
        <button type="button" className="btn btn-fantasma" onClick={onCerrar}>Cancelar</button>
      </div>
    </div>
  )
}

/** 10 · Seguir a la banda (US-01.05): un toque abre la cuenta oficial. */
function HojaSeguir({ onCerrar }: { onCerrar: () => void }) {
  return (
    <Hoja titulo={`Seguí a ${banda.nombre}`} bajada="Elegí dónde. Son las cuentas oficiales de la banda." onCerrar={onCerrar}>
      <div style={{ display: 'grid', gap: 12 }}>
        {enlacesOficiales.map((e, i) => <BotonSeguir key={e.plataforma} enlace={e} principal={i === 0} />)}
      </div>
      <p className="nota" style={{ textAlign: 'center' }}>Se abre la app de la plataforma. No pedimos registro.</p>
    </Hoja>
  )
}

/** 08 · Compartir un tema como tarjeta (S1-03-03): compartir → canal → enviar, en 3 toques. */
function HojaCompartir({ cancion, onCerrar }: { cancion: Cancion; onCerrar: () => void }) {
  const [copiado, setCopiado] = useState(false)
  const url = `https://${urlTema(cancion)}`
  const mensaje = `Escuchá este tema de ${banda.nombre}, te va a gustar:`
  const copiar = async () => {
    void registrarCompartir(cancion, 'otro', mensaje)
    try { await navigator.clipboard.writeText(`${mensaje} ${url}`); setCopiado(true) } catch { setCopiado(false) }
  }
  const stories = async () => {
    void registrarCompartir(cancion, 'instagram_stories', mensaje)
    if (navigator.share) { try { await navigator.share({ title: cancion.titulo, text: mensaje, url }) } catch { /* cancelado */ } }
    else { try { await navigator.clipboard.writeText(`${mensaje} ${url}`); setCopiado(true) } catch { setCopiado(false) } }
  }
  return (
    <Hoja titulo="Compartir este tema" bajada="Tus amigos llegan directo a escucharlo, sin registrarse." onCerrar={onCerrar}>
      <figure className="tarjeta-compartir" style={{ margin: 0 }} aria-label="Vista previa de la tarjeta">
        <div className="arte">
          <img src={cancion.portada} alt="" />
          <div><span className="eyebrow" style={{ fontFamily: 'var(--font-heading)', fontSize: 16 }}>{banda.nombre}</span><b>{cancion.titulo}</b></div>
        </div>
        <div className="datos"><div>{cancion.disco} · {cancion.anio}</div><div className="nota">labanderola.uy</div></div>
        <figcaption className="mensaje">{mensaje}<br /><span style={{ color: 'var(--primary)' }}>{urlTema(cancion)}</span></figcaption>
      </figure>
      <div className="compartir-botones">
        <a className="btn btn-primario" href={`https://wa.me/?text=${encodeURIComponent(`${mensaje} ${url}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => void registrarCompartir(cancion, 'whatsapp', mensaje)}><MessageCircle size={15} aria-hidden /> WhatsApp</a>
        <button type="button" className="btn btn-borde" onClick={stories}><Sparkles size={15} aria-hidden /> Stories</button>
        <button type="button" className="btn btn-borde" onClick={copiar}>{copiado ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />} {copiado ? 'Copiado' : 'Copiar link'}</button>
      </div>
      <span className="sr-only" aria-live="polite">{copiado ? 'Link copiado' : ''}</span>
    </Hoja>
  )
}
