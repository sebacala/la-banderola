/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import type { Cancion } from '../data'
import { registrar } from '../lib/medicion'

/**
 * Máquina de estados de la reproducción (nota «Clase 07 · Canción» en Obsidian).
 *
 *   reposo ─reproducir→ cargando ─listo→ reproduciendo ─pausar→ pausado ─reanudar→ reproduciendo
 *                          └─falla / timeout 8 s→ error ─reintentar→ cargando
 *   reproduciendo ─fin→ cargando (siguiente)  |  último tema ─fin→ finalizado (P4)
 *
 * Guarda: una sola canción activa. Reproducir otra deja la anterior en reposo.
 */
export type Estado = 'reposo' | 'cargando' | 'reproduciendo' | 'pausado' | 'error'

type S = {
  activa: Cancion | null
  estado: Exclude<Estado, 'reposo'> | null
  posicion: number
  cola: Cancion[]
  finalizado: boolean
}

type Ev =
  | { type: 'REPRODUCIR'; cancion: Cancion; cola?: Cancion[] }
  | { type: 'LISTO' } | { type: 'FALLA' } | { type: 'PAUSAR' } | { type: 'REANUDAR' } | { type: 'REINTENTAR' }
  | { type: 'TICK'; seg: number } | { type: 'FIN' } | { type: 'SIGUIENTE' } | { type: 'ANTERIOR' }

const inicial: S = { activa: null, estado: null, posicion: 0, cola: [], finalizado: false }

const cargar = (s: S, c: Cancion): S => ({ ...s, activa: c, estado: 'cargando', posicion: 0, finalizado: false })

function reducer(s: S, e: Ev): S {
  const i = s.cola.findIndex((c) => c.id === s.activa?.id)
  switch (e.type) {
    case 'REPRODUCIR': {
      const cola = e.cola ?? s.cola
      if (s.activa?.id === e.cancion.id && s.estado === 'pausado') return { ...s, estado: 'reproduciendo' }
      if (s.activa?.id === e.cancion.id && (s.estado === 'reproduciendo' || s.estado === 'cargando')) return s
      return cargar({ ...s, cola }, e.cancion)
    }
    case 'LISTO': return s.estado === 'cargando' ? { ...s, estado: 'reproduciendo' } : s
    case 'FALLA': return s.estado === 'cargando' ? { ...s, estado: 'error' } : s
    case 'PAUSAR': return s.estado === 'reproduciendo' ? { ...s, estado: 'pausado' } : s
    case 'REANUDAR': return s.estado === 'pausado' ? { ...s, estado: 'reproduciendo' } : s
    case 'REINTENTAR': return s.estado === 'error' && s.activa ? cargar(s, s.activa) : s
    case 'TICK': return s.estado === 'reproduciendo' ? { ...s, posicion: s.posicion + e.seg } : s
    case 'FIN':
    case 'SIGUIENTE': {
      const sig = i >= 0 ? s.cola[i + 1] : undefined
      if (sig) return cargar(s, sig)
      return e.type === 'FIN' ? { ...s, estado: null, posicion: 0, finalizado: true } : s
    }
    case 'ANTERIOR': {
      if (s.posicion > 3 && s.activa) return cargar(s, s.activa) // reinicia el tema, como en cualquier reproductor
      const ant = i > 0 ? s.cola[i - 1] : undefined
      return ant ? cargar(s, ant) : s
    }
  }
}

type Ctx = S & {
  indice: number
  estadoDe: (c: Cancion) => Estado
  reproducir: (c: Cancion, cola?: Cancion[]) => void
  pausar: () => void
  reanudar: () => void
  reintentar: () => void
  siguiente: () => void
  anterior: () => void
}

const PlayerCtx = createContext<Ctx | null>(null)

const CARGA_MS = 900
const TIMEOUT_MS = 8000
/** Sin registro, los embeds solo reproducen fragmentos de 30 s (nota de las pantallas 03 y 04). */
export const FRAGMENTO_S = 30
/** `?rapido` en la URL acelera el tiempo ×10 (solo para pruebas). */
const VELOCIDAD_DEMO =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('rapido') ? 10 : 1
export const largoDe = (c: Cancion) => Math.min(c.duracion, FRAGMENTO_S)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [s, dispatch] = useReducer(reducer, inicial)

  // Cargando: simula la respuesta del embed, con guarda de timeout → error.
  useEffect(() => {
    if (s.estado !== 'cargando' || !s.activa) return
    const falla = s.activa.sinFuente
    const t = setTimeout(() => dispatch({ type: falla ? 'FALLA' : 'LISTO' }), CARGA_MS * (falla ? 1.5 : 1))
    const timeout = setTimeout(() => dispatch({ type: 'FALLA' }), TIMEOUT_MS)
    return () => { clearTimeout(t); clearTimeout(timeout) }
  }, [s.estado, s.activa])

  // Medición (T02 § 6): reproducir → play · error → error_reproduccion · fin → tema_completo
  useEffect(() => {
    if (!s.activa) return
    if (s.estado === 'cargando') void registrar('play', 'cancion', s.activa.id)
    if (s.estado === 'error') void registrar('error_reproduccion', 'cancion', s.activa.id)
  }, [s.estado, s.activa])

  useEffect(() => {
    if (s.estado !== 'reproduciendo') return
    const id = setInterval(() => dispatch({ type: 'TICK', seg: VELOCIDAD_DEMO / 4 }), 250)
    return () => clearInterval(id)
  }, [s.estado])

  useEffect(() => {
    if (s.activa && s.estado === 'reproduciendo' && s.posicion >= largoDe(s.activa)) {
      void registrar('tema_completo', 'cancion', s.activa.id)
      dispatch({ type: 'FIN' })
    }
  }, [s.posicion, s.activa, s.estado])

  const value: Ctx = {
    ...s,
    indice: s.cola.findIndex((c) => c.id === s.activa?.id),
    estadoDe: (c) => (s.activa?.id === c.id && s.estado ? s.estado : 'reposo'),
    reproducir: (c, cola) => dispatch({ type: 'REPRODUCIR', cancion: c, cola }),
    pausar: () => dispatch({ type: 'PAUSAR' }),
    reanudar: () => dispatch({ type: 'REANUDAR' }),
    reintentar: () => dispatch({ type: 'REINTENTAR' }),
    siguiente: () => dispatch({ type: 'SIGUIENTE' }),
    anterior: () => dispatch({ type: 'ANTERIOR' }),
  }
  return <PlayerCtx.Provider value={value}>{children}</PlayerCtx.Provider>
}

export function usePlayer() {
  const c = useContext(PlayerCtx)
  if (!c) throw new Error('usePlayer fuera de PlayerProvider')
  return c
}
