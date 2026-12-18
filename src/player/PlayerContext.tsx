/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useReducer, useRef, type ReactNode } from 'react'
import type { Cancion } from '../data'

/**
 * Máquina de estados de la reproducción (ver nota «Clase 07 · Canción» en Obsidian).
 *
 *   reposo ──reproducir──▶ cargando ──listo──▶ reproduciendo ──pausar──▶ pausado
 *                             │                    ▲   │                  │
 *                             └─falla/timeout─▶ error  └──fin──▶ siguiente │
 *                                         └─reintentar─▶ cargando ◀─reanudar┘ (directo a reproduciendo)
 *
 * Guarda: solo una canción activa. Reproducir otra deja la anterior en reposo.
 */
export type Estado = 'reposo' | 'cargando' | 'reproduciendo' | 'pausado' | 'error'

type S = { activa: Cancion | null; estado: Exclude<Estado, 'reposo'> | null; posicion: number; cola: Cancion[] }

type Ev =
  | { type: 'REPRODUCIR'; cancion: Cancion; cola?: Cancion[] }
  | { type: 'LISTO' }
  | { type: 'FALLA' }
  | { type: 'PAUSAR' }
  | { type: 'REANUDAR' }
  | { type: 'REINTENTAR' }
  | { type: 'TICK'; seg: number }
  | { type: 'FIN' }
  | { type: 'DETENER' }

const inicial: S = { activa: null, estado: null, posicion: 0, cola: [] }

function reducer(s: S, e: Ev): S {
  switch (e.type) {
    case 'REPRODUCIR':
      // Guarda «una sola activa»: cualquier otra pasa implícitamente a reposo.
      if (s.activa?.id === e.cancion.id && s.estado === 'pausado') return { ...s, estado: 'reproduciendo' }
      if (s.activa?.id === e.cancion.id && (s.estado === 'reproduciendo' || s.estado === 'cargando')) return s
      return { activa: e.cancion, estado: 'cargando', posicion: 0, cola: e.cola ?? s.cola }
    case 'LISTO':
      return s.estado === 'cargando' ? { ...s, estado: 'reproduciendo' } : s
    case 'FALLA':
      return s.estado === 'cargando' ? { ...s, estado: 'error' } : s
    case 'PAUSAR':
      return s.estado === 'reproduciendo' ? { ...s, estado: 'pausado' } : s
    case 'REANUDAR':
      return s.estado === 'pausado' ? { ...s, estado: 'reproduciendo' } : s
    case 'REINTENTAR':
      return s.estado === 'error' ? { ...s, estado: 'cargando', posicion: 0 } : s
    case 'TICK':
      return s.estado === 'reproduciendo' ? { ...s, posicion: s.posicion + e.seg } : s
    case 'FIN': {
      const i = s.cola.findIndex((c) => c.id === s.activa?.id)
      const sig = i >= 0 ? s.cola[i + 1] : undefined
      return sig ? { ...s, activa: sig, estado: 'cargando', posicion: 0 } : { ...s, activa: null, estado: null, posicion: 0 }
    }
    case 'DETENER':
      return { ...inicial, cola: s.cola }
  }
}

type Ctx = S & {
  estadoDe: (c: Cancion) => Estado
  reproducir: (c: Cancion, cola?: Cancion[]) => void
  pausar: () => void
  reanudar: () => void
  reintentar: () => void
  siguiente: () => void
  detener: () => void
  terminoCola: boolean
}

const PlayerCtx = createContext<Ctx | null>(null)

const CARGA_DEMO_MS = 1000
const TIMEOUT_MS = 8000
/** En la demo el tiempo corre x12 para poder ver el fin de tema sin esperar 3 minutos. */
const VELOCIDAD_DEMO = 12

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [s, dispatch] = useReducer(reducer, inicial)
  const terminoRef = useRef(false)
  const [, forzar] = useReducer((x: number) => x + 1, 0)

  // Cargando: simula la respuesta del embed. Guarda de timeout → error.
  useEffect(() => {
    if (s.estado !== 'cargando' || !s.activa) return
    const falla = s.activa.simularError
    const t = setTimeout(() => dispatch({ type: falla ? 'FALLA' : 'LISTO' }), falla ? CARGA_DEMO_MS * 1.4 : CARGA_DEMO_MS)
    const timeout = setTimeout(() => dispatch({ type: 'FALLA' }), TIMEOUT_MS)
    return () => { clearTimeout(t); clearTimeout(timeout) }
  }, [s.estado, s.activa])

  // Reproduciendo: avanza el tiempo y dispara FIN.
  useEffect(() => {
    if (s.estado !== 'reproduciendo') return
    const id = setInterval(() => dispatch({ type: 'TICK', seg: VELOCIDAD_DEMO / 4 }), 250)
    return () => clearInterval(id)
  }, [s.estado])

  useEffect(() => {
    if (s.activa && s.estado === 'reproduciendo' && s.posicion >= s.activa.duracion) {
      const esUltima = s.cola.length > 0 && s.cola[s.cola.length - 1].id === s.activa.id
      terminoRef.current = esUltima
      forzar()
      dispatch({ type: 'FIN' })
    }
  }, [s.posicion, s.activa, s.estado, s.cola])

  const reproducir = useCallback((c: Cancion, cola?: Cancion[]) => {
    terminoRef.current = false
    dispatch({ type: 'REPRODUCIR', cancion: c, cola })
  }, [])

  const value: Ctx = {
    ...s,
    terminoCola: terminoRef.current,
    estadoDe: (c) => (s.activa?.id === c.id && s.estado ? s.estado : 'reposo'),
    reproducir,
    pausar: () => dispatch({ type: 'PAUSAR' }),
    reanudar: () => dispatch({ type: 'REANUDAR' }),
    reintentar: () => dispatch({ type: 'REINTENTAR' }),
    siguiente: () => dispatch({ type: 'FIN' }),
    detener: () => dispatch({ type: 'DETENER' }),
  }
  return <PlayerCtx.Provider value={value}>{children}</PlayerCtx.Provider>
}

export function usePlayer() {
  const c = useContext(PlayerCtx)
  if (!c) throw new Error('usePlayer fuera de PlayerProvider')
  return c
}
