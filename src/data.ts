// Contenido de ejemplo, igual al del archivo de Figma.
// ⚠️ Textos y temas provisorios: confirmar con la banda.

export type Cancion = {
  id: string
  titulo: string
  slug: string
  disco: string
  anio: number
  duracion: number // segundos
  portada: string
  /** Embed oficial (Spotify / YouTube). Vacío = reproducción de demostración. */
  embedUrl?: string
  enlaces: { plataforma: 'Spotify' | 'YouTube'; url: string }[]
  /** Solo para la demo: fuerza el estado Error y poder probarlo. */
  simularError?: boolean
}

const base = import.meta.env.BASE_URL

export const canciones: Cancion[] = [
  {
    id: 'c1',
    titulo: 'Todo lo que queda',
    slug: 'todo-lo-que-queda',
    disco: 'La orilla',
    anio: 2025,
    duracion: 222,
    portada: `${base}portadas/todo-lo-que-queda.jpg`,
    enlaces: [
      { plataforma: 'Spotify', url: 'https://open.spotify.com/' },
      { plataforma: 'YouTube', url: 'https://www.youtube.com/' },
    ],
  },
  {
    id: 'c2',
    titulo: 'La ciudad despierta',
    slug: 'la-ciudad-despierta',
    disco: 'Días de viento',
    anio: 2023,
    duracion: 245,
    portada: `${base}portadas/la-ciudad-despierta.jpg`,
    enlaces: [
      { plataforma: 'Spotify', url: 'https://open.spotify.com/' },
      { plataforma: 'YouTube', url: 'https://www.youtube.com/' },
    ],
  },
  {
    id: 'c3',
    titulo: 'Volver a salir',
    slug: 'volver-a-salir',
    disco: 'A cielo abierto',
    anio: 2021,
    duracion: 198,
    portada: `${base}portadas/volver-a-salir.jpg`,
    enlaces: [
      { plataforma: 'Spotify', url: 'https://open.spotify.com/' },
      { plataforma: 'YouTube', url: 'https://www.youtube.com/' },
    ],
    simularError: true,
  },
]

export const formatoDuracion = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
