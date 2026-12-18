// Contenido de ejemplo, igual al del archivo de Figma.
// ⚠️ Textos, temas y enlaces provisorios: confirmar con la banda.

export type Cancion = {
  id: string
  orden: number
  titulo: string
  slug: string
  disco: string
  anio: number
  duracion: number // segundos
  portada: string
  /** Embed oficial (Spotify / YouTube). Vacío = reproducción de demostración. */
  embedUrl?: string
  enlaces: { plataforma: 'Spotify' | 'YouTube'; url: string }[]
  /** Solo demo: fuerza el estado Error (se activa con ?simular=error en la URL). */
  simularError?: boolean
}

const base = import.meta.env.BASE_URL
const portada = (archivo: string) => `${base}portadas/${archivo}.jpg`
const enlaces: Cancion['enlaces'] = [
  { plataforma: 'Spotify', url: 'https://open.spotify.com/' },
  { plataforma: 'YouTube', url: 'https://www.youtube.com/' },
]

const simularError =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('simular') === 'error'

export const canciones: Cancion[] = [
  { id: 'c1', orden: 1, titulo: 'Todo lo que queda', slug: 'todo-lo-que-queda', disco: 'La orilla', anio: 2025, duracion: 222, portada: portada('todo-lo-que-queda'), enlaces },
  { id: 'c2', orden: 2, titulo: 'Al otro lado', slug: 'al-otro-lado', disco: 'La orilla', anio: 2025, duracion: 250, portada: portada('todo-lo-que-queda'), enlaces },
  { id: 'c3', orden: 3, titulo: 'La ciudad despierta', slug: 'la-ciudad-despierta', disco: 'Días de viento', anio: 2023, duracion: 245, portada: portada('la-ciudad-despierta'), enlaces, simularError },
  { id: 'c4', orden: 4, titulo: 'Un lugar al sur', slug: 'un-lugar-al-sur', disco: 'Días de viento', anio: 2023, duracion: 231, portada: portada('la-ciudad-despierta'), enlaces },
  { id: 'c5', orden: 5, titulo: 'Volver a salir', slug: 'volver-a-salir', disco: 'A cielo abierto', anio: 2021, duracion: 198, portada: portada('volver-a-salir'), enlaces },
]

/** Selección «Empezá por acá» (ENT-05). */
export const seleccion = {
  nombre: 'Empezá por acá',
  descripcion: 'Cinco canciones para empezar a conocernos. Elegí una y escuchá acá.',
  items: canciones,
  destacadaId: 'c1',
}

export const enlacePrincipal = { plataforma: 'Spotify', url: 'https://open.spotify.com/' }

export const formatoDuracion = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
