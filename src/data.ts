// Contenido de ejemplo, igual al de las pantallas «JTBD 01» del archivo de Figma.
// ⚠️ Textos, temas, integrantes, influencias y cuentas oficiales son provisorios: confirmar con la banda.

const base = import.meta.env.BASE_URL
const portada = (archivo: string) => `${base}portadas/${archivo}.jpg`

export type Plataforma = 'Spotify' | 'YouTube' | 'Instagram'
export type Enlace = { plataforma: Plataforma; url: string }

/** ENT-10 · Enlace oficial (URLs de relleno hasta tener las cuentas reales). */
export const enlacesOficiales: Enlace[] = [
  { plataforma: 'Spotify', url: 'https://open.spotify.com/' },
  { plataforma: 'YouTube', url: 'https://www.youtube.com/' },
  { plataforma: 'Instagram', url: 'https://www.instagram.com/' },
]

export type Disco = { id: string; titulo: string; tipo: 'Álbum'; anio: number; portada: string; pistas: number }

export const discos: Disco[] = [
  { id: 'la-orilla', titulo: 'La orilla', tipo: 'Álbum', anio: 2025, portada: portada('todo-lo-que-queda'), pistas: 8 },
  { id: 'dias-de-viento', titulo: 'Días de viento', tipo: 'Álbum', anio: 2023, portada: portada('la-ciudad-despierta'), pistas: 8 },
  { id: 'a-cielo-abierto', titulo: 'A cielo abierto', tipo: 'Álbum', anio: 2021, portada: portada('volver-a-salir'), pistas: 8 },
]

export type Cancion = {
  id: string
  titulo: string
  slug: string
  discoId: string
  disco: string
  anio: number
  pista: number
  duracion: number // segundos
  portada: string
  /** Embed oficial (Spotify / YouTube). Vacío = reproducción de demostración. */
  embedUrl?: string
  enlaces: Enlace[]
  /** Solo demo: fuerza el estado Error (se activa con ?simular=error en la URL). */
  simularError?: boolean
}

const simularError =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('simular') === 'error'

const enlacesTema: Enlace[] = enlacesOficiales.slice(0, 2)

function tema(id: string, titulo: string, discoId: string, pista: number, dur: string, extra: Partial<Cancion> = {}): Cancion {
  const d = discos.find((x) => x.id === discoId)!
  const [m, s] = dur.split(':').map(Number)
  const slug = titulo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  return { id, titulo, slug, discoId, disco: d.titulo, anio: d.anio, pista, duracion: m * 60 + s, portada: d.portada, enlaces: enlacesTema, ...extra }
}

export const canciones: Cancion[] = [
  tema('c1', 'Todo lo que queda', 'la-orilla', 1, '3:42'),
  tema('c2', 'Al otro lado', 'la-orilla', 2, '4:10'),
  tema('c3', 'La ciudad despierta', 'dias-de-viento', 3, '4:05', { simularError }),
  tema('c4', 'Un lugar al sur', 'dias-de-viento', 5, '3:51'),
  tema('c5', 'Volver a salir', 'a-cielo-abierto', 2, '3:18'),
  tema('c6', 'Marea baja', 'la-orilla', 3, '3:18'),
  tema('c7', 'Rambla', 'la-orilla', 7, '4:40'),
  tema('c8', 'La orilla', 'la-orilla', 8, '5:12'),
]

const porId = (id: string) => canciones.find((c) => c.id === id)!

/** ENT-05 · Selección «Empezá por acá». */
export const seleccion = {
  nombre: 'Empezá por acá',
  descripcion: 'Cinco canciones que elegimos para que nos conozcas. Dale play y dejá que sigan solas.',
  items: ['c1', 'c2', 'c3', 'c4', 'c5'].map(porId),
}

/** S1-02-03 · Playlist embebida «Lo esencial». */
export const loEsencial = {
  nombre: 'Lo esencial',
  descripcion: 'Nuestra lista en Spotify con los temas que no pueden faltar.',
  embedUrl: '', // pendiente: URL de embed oficial
}

/** ENT-07 · Sugerencia: «si te gustó este…» (autorrelación de Canción). */
export const sugerencias: Record<string, { id: string; motivo: string }[]> = {
  c1: [{ id: 'c2', motivo: 'Del mismo disco' }, { id: 'c3', motivo: 'Mismo clima' }, { id: 'c5', motivo: 'El favorito en vivo' }],
}

export function sugerenciasDe(c: Cancion): { cancion: Cancion; motivo: string }[] {
  const propias = sugerencias[c.id]
  if (propias) return propias.map((s) => ({ cancion: porId(s.id), motivo: s.motivo }))
  // Regla por defecto mientras la banda no curó todas: mismo disco + dos de la selección.
  const mismoDisco = canciones.find((x) => x.discoId === c.discoId && x.id !== c.id)
  const otras = seleccion.items.filter((x) => x.id !== c.id && x.id !== mismoDisco?.id).slice(0, mismoDisco ? 2 : 3)
  return [
    ...(mismoDisco ? [{ cancion: mismoDisco, motivo: 'Del mismo disco' }] : []),
    ...otras.map((x, i) => ({ cancion: x, motivo: i === 0 ? 'Mismo clima' : 'De la selección' })),
  ]
}

/** ENT-01 · Banda. */
export const banda = {
  nombre: 'La Banderola',
  origen: 'Montevideo, Uruguay',
  genero: 'Rock',
  frase: 'Rock rioplatense hecho en casa: canciones de barrio para cantar fuerte y escuchar despacio.',
  sueneA: 'Suena a Jaime Roos + No Te Va Gustar',
  presentacion: 'Cuatro amigos de Montevideo que empezaron a ensayar en 2014 en el club Platense.',
  ordenFoto: 'De izquierda a derecha: Martina, Andrés, Diego y Lucía.',
}

/** ENT-08 · Valor. */
export const valores = [
  'Tocamos cada show como si fuera el último.',
  'Cantamos sobre el barrio porque ahí aprendimos todo.',
  'La música se comparte: nadie llega solo a una canción.',
]

/** ENT-02 · Integrante. */
export const integrantes = [
  { nombre: 'Martina Suárez', rol: 'Voz y guitarra' },
  { nombre: 'Andrés Silva', rol: 'Guitarra y teclados' },
  { nombre: 'Diego Pereira', rol: 'Bajo' },
  { nombre: 'Lucía Fernández', rol: 'Batería' },
]

/** ENT-09 · Influencia. */
export const influencias = [
  { nombre: 'Jaime Roos', motivo: 'Nos enseñó que el barrio también es una canción.', sueneA: true },
  { nombre: 'No Te Va Gustar', motivo: 'La prueba de que el rock de acá llena estadios sin dejar el murgueo.', sueneA: true },
  { nombre: 'Eduardo Mateo', motivo: 'Por la libertad de mezclar candombe con todo lo demás.' },
  { nombre: 'El Cuarteto de Nos', motivo: 'Letras que cuentan historias como si fueran charlas.' },
  { nombre: 'Luis Alberto Spinetta', motivo: 'Por animarnos a escribir distinto.' },
].map((i) => ({ ...i, url: `https://open.spotify.com/search/${encodeURIComponent(i.nombre)}` }))

/** ENT-11 · Video de presentación. */
export const video = { duracion: 28, titulo: 'Nos presentamos en 28 segundos' }

export const dominio = 'labanderola.uy'
export const urlTema = (c: Cancion) => `${dominio}/temas/${c.slug}`

export const formatoDuracion = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** Búsqueda por nombre de tema o de disco (la letra se agrega cuando haya letras cargadas). */
export function buscar(q: string) {
  const n = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()
  const k = n(q)
  if (!k) return { temas: [], discos: [] }
  return {
    temas: canciones.filter((c) => n(c.titulo).includes(k)),
    discos: discos.filter((d) => n(d.titulo).includes(k)),
  }
}
