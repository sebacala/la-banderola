/**
 * Datos de la web. Al arrancar, `src/datos/cargar.ts` los trae de Supabase y los
 * aplica con `aplicarDatos()`. Los valores de abajo son el respaldo local (mismo
 * contenido que supabase/seed.sql) para cuando no hay base configurada, p. ej. en Figma Make.
 * ⚠️ Contenido ficticio: reemplazar por el de la banda.
 */

const base = import.meta.env.BASE_URL
export const portadaRespaldo = `${base}portadas/sin-portada.svg`
/** Las rutas guardadas en la base son relativas al sitio («/portadas/x.jpg»). */
export const recurso = (ruta: string | null | undefined) => (ruta ? (ruta.startsWith('http') ? ruta : `${base}${ruta.replace(/^\//, '')}`) : portadaRespaldo)

export type Plataforma = 'Spotify' | 'YouTube' | 'Instagram' | 'Bandcamp'
export type Enlace = { id: string; plataforma: Plataforma; url: string; texto: string }

export type Disco = { id: string; titulo: string; tipo: string; anio: number; portada: string; pistas: number }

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
  audioUrl: string | null
  embedUrl: string | null
  /** Regla T02: sin audio_url ni embed_url no se puede reproducir acá → estado Error con salida a la plataforma. */
  sinFuente: boolean
  enlaces: { plataforma: Plataforma; url: string }[]
}

export type Seleccion = { id: string; nombre: string; descripcion: string; visible: boolean; aviso: boolean; continua: boolean; items: Cancion[] }

// ── Respaldo local ───────────────────────────────────────────────────────────
const tipoDisco: Record<string, string> = { album: 'Álbum', ep: 'EP', single: 'Single', colaboracion: 'Colaboración' }
const nombrePlataforma: Record<string, Plataforma> = { spotify: 'Spotify', youtube: 'YouTube', instagram: 'Instagram', bandcamp: 'Bandcamp' }

export let discos: Disco[] = [
  { id: 'LAN-01', titulo: 'La orilla', tipo: 'Álbum', anio: 2025, portada: recurso('/portadas/todo-lo-que-queda.jpg'), pistas: 8 },
  { id: 'LAN-02', titulo: 'Días de viento', tipo: 'Álbum', anio: 2023, portada: recurso('/portadas/la-ciudad-despierta.jpg'), pistas: 8 },
  { id: 'LAN-03', titulo: 'A cielo abierto', tipo: 'Álbum', anio: 2021, portada: recurso('/portadas/volver-a-salir.jpg'), pistas: 8 },
]

const enlacesTema = [
  { plataforma: 'Spotify' as const, url: 'https://open.spotify.com/' },
  { plataforma: 'YouTube' as const, url: 'https://www.youtube.com/' },
]
function tema(id: string, titulo: string, discoId: string, pista: number, dur: number, audio: string | null = `/audio/${id.toLowerCase()}.mp3`): Cancion {
  const d = discos.find((x) => x.id === discoId)!
  const slug = titulo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  return { id, titulo, slug, discoId, disco: d.titulo, anio: d.anio, pista, duracion: dur, portada: d.portada, audioUrl: audio, embedUrl: null, sinFuente: !audio, enlaces: enlacesTema }
}

export let canciones: Cancion[] = [
  tema('CAN-01', 'Todo lo que queda', 'LAN-01', 1, 222),
  tema('CAN-02', 'Al otro lado', 'LAN-01', 2, 250),
  tema('CAN-03', 'La ciudad despierta', 'LAN-02', 3, 245),
  tema('CAN-04', 'Un lugar al sur', 'LAN-02', 5, 231, null),
  tema('CAN-05', 'Volver a salir', 'LAN-03', 2, 198),
  tema('CAN-06', 'Marea baja', 'LAN-01', 3, 198),
  tema('CAN-07', 'Rambla', 'LAN-01', 7, 280),
  tema('CAN-08', 'La orilla', 'LAN-01', 8, 312),
]
const porId = (id: string) => canciones.find((c) => c.id === id)!

export let seleccion: Seleccion = {
  id: 'SEL-01', nombre: 'Empezá por acá',
  descripcion: 'Cinco canciones que elegimos para que nos conozcas. Dale play y dejá que sigan solas.',
  visible: true, aviso: true, continua: true,
  items: ['CAN-01', 'CAN-02', 'CAN-03', 'CAN-04', 'CAN-05'].map(porId),
}

export let loEsencial = { id: 'SEL-02', nombre: 'Lo esencial', descripcion: 'Nuestra lista en Spotify con los temas que no pueden faltar.', embedUrl: '', cantidad: 5 }

let sugerencias: Record<string, { id: string; motivo: string }[]> = {
  'CAN-01': [{ id: 'CAN-02', motivo: 'Del mismo disco' }, { id: 'CAN-03', motivo: 'Mismo clima' }, { id: 'CAN-05', motivo: 'El favorito en vivo' }],
}

export let banda = {
  nombre: 'La Banderola',
  origen: 'Montevideo, Uruguay',
  genero: 'Rock',
  frase: 'Rock rioplatense hecho en casa: canciones de barrio para cantar fuerte y escuchar despacio.',
  sueneA: 'Suena a Jaime Roos + No Te Va Gustar',
  fotoAlt: 'Foto principal de la banda',
  presentacion: 'Cuatro amigos de Montevideo que empezaron a ensayar en 2014 en el club Platense.',
  ordenFoto: 'De izquierda a derecha: Martina, Andrés, Diego y Lucía.',
}

export let enlacesOficiales: Enlace[] = [
  { id: 'ENL-01', plataforma: 'Spotify', url: 'https://open.spotify.com/', texto: 'Seguir en Spotify' },
  { id: 'ENL-02', plataforma: 'YouTube', url: 'https://www.youtube.com/', texto: 'Seguir en YouTube' },
  { id: 'ENL-03', plataforma: 'Instagram', url: 'https://www.instagram.com/', texto: 'Seguir en Instagram' },
]

export let valores = [
  'Tocamos cada show como si fuera el último.',
  'Cantamos sobre el barrio porque ahí aprendimos todo.',
  'La música se comparte: nadie llega solo a una canción.',
]

export let integrantes = [
  { nombre: 'Martina Suárez', rol: 'Voz y guitarra' },
  { nombre: 'Andrés Silva', rol: 'Guitarra y teclados' },
  { nombre: 'Diego Pereira', rol: 'Bajo' },
  { nombre: 'Lucía Fernández', rol: 'Batería' },
]

export let influencias = [
  { nombre: 'Jaime Roos', motivo: 'Nos enseñó que el barrio también es una canción.', sueneA: true },
  { nombre: 'No Te Va Gustar', motivo: 'La prueba de que el rock de acá llena estadios sin dejar el murgueo.', sueneA: true },
  { nombre: 'Eduardo Mateo', motivo: 'Por la libertad de mezclar candombe con todo lo demás.', sueneA: false },
  { nombre: 'El Cuarteto de Nos', motivo: 'Letras que cuentan historias como si fueran charlas.', sueneA: false },
  { nombre: 'Luis Alberto Spinetta', motivo: 'Por animarnos a escribir distinto.', sueneA: false },
].map((i) => ({ ...i, url: `https://open.spotify.com/search/${encodeURIComponent(i.nombre)}` }))

export let video = { id: 'VID-01', duracion: 28, titulo: 'Nos presentamos en 28 segundos' }

/** De dónde vienen los datos que se están mostrando. */
export let origenDatos: 'supabase' | 'local' = 'local'

// ── Aplicar lo que llega de Supabase ─────────────────────────────────────────
/* eslint-disable @typescript-eslint/no-explicit-any */
export function aplicarDatos(d: Record<string, any[]>) {
  const b = d.banda[0]
  discos = d.lanzamiento.map((l) => ({ id: l.id, titulo: l.titulo, tipo: tipoDisco[l.tipo] ?? l.tipo, anio: l.anio, portada: recurso(l.portada), pistas: l.cantidad_pistas ?? 1 }))
  canciones = d.cancion.map((c) => {
    const disco = discos.find((x) => x.id === c.lanzamiento_id)!
    const enl = Object.entries(c.enlaces_plataforma ?? {}).map(([k, url]) => ({ plataforma: nombrePlataforma[k] ?? (k as Plataforma), url: String(url) }))
    return { id: c.id, titulo: c.titulo, slug: c.slug, discoId: disco.id, disco: disco.titulo, anio: disco.anio, pista: c.numero_pista ?? 1, duracion: c.duracion, portada: disco.portada, audioUrl: c.audio_url, embedUrl: c.embed_url, sinFuente: !c.audio_url && !c.embed_url, enlaces: enl }
  })
  const sel = d.seleccion.find((s) => s.nombre === 'Empezá por acá') ?? d.seleccion[0]
  const itemsDe = (id: string) => d.item_seleccion.filter((i) => i.seleccion_id === id).sort((x, y) => x.orden - y.orden).map((i) => porId(i.cancion_id)).filter(Boolean)
  const items = sel ? itemsDe(sel.id) : []
  seleccion = {
    id: sel?.id ?? '', nombre: sel?.nombre ?? 'Empezá por acá', descripcion: sel?.descripcion ?? '',
    // T02: solo se muestra si está publicada y tiene entre 4 y 6 ítems (escenario E3).
    visible: !!sel && sel.estado === 'publicada' && items.length >= 4 && items.length <= 6,
    aviso: !!sel?.aviso_fragmentos, continua: sel?.reproduccion_continua ?? true, items,
  }
  const esencial = d.seleccion.find((s) => s.modo === 'embebida' && s.estado === 'publicada')
  if (esencial) {
    const url = String(esencial.embed_url ?? '')
    loEsencial = { id: esencial.id, nombre: esencial.nombre, descripcion: esencial.descripcion, embedUrl: url.includes('PENDIENTE') ? '' : url, cantidad: itemsDe(esencial.id).length }
  }
  sugerencias = {}
  for (const s of [...d.sugerencia].sort((x, y) => x.orden - y.orden)) (sugerencias[s.cancion_origen_id] ??= []).push({ id: s.cancion_sugerida_id, motivo: s.motivo ?? 'Te puede gustar' })
  const ints = d.integrante.sort((x, y) => x.orden - y.orden)
  banda = {
    nombre: b.nombre, origen: b.origen, genero: b.genero, frase: b.frase_identidad, sueneA: b.etiqueta_afinidad ?? '', fotoAlt: b.foto_alt,
    presentacion: banda.presentacion,
    ordenFoto: `De izquierda a derecha: ${ints.map((i) => i.nombre.split(' ')[0]).join(', ').replace(/, ([^,]*)$/, ' y $1')}.`,
  }
  enlacesOficiales = [...d.enlace_oficial].sort((x, y) => Number(y.es_principal) - Number(x.es_principal) || x.orden - y.orden)
    .map((e) => ({ id: e.id, plataforma: nombrePlataforma[e.plataforma], url: e.url, texto: e.texto_boton }))
  // T02: un valor sin aprobar no se publica (escenario E13).
  valores = d.valor.filter((v) => v.aprobado_por_banda).sort((x, y) => x.orden - y.orden).map((v) => v.texto)
  integrantes = ints.map((i) => ({ nombre: i.nombre, rol: i.rol }))
  influencias = d.influencia.sort((x, y) => x.orden - y.orden).map((i) => ({ nombre: i.artista, motivo: i.motivo, sueneA: i.destacada_en_etiqueta, url: i.enlace_escucha ?? `https://open.spotify.com/search/${encodeURIComponent(i.artista)}` }))
  const v = d.video_presentacion[0]
  if (v) video = { id: v.id, duracion: v.duracion, titulo: `Nos presentamos en ${v.duracion} segundos` }
  origenDatos = 'supabase'
}
/* eslint-enable @typescript-eslint/no-explicit-any */

// ── Derivados ────────────────────────────────────────────────────────────────
export function sugerenciasDe(c: Cancion): { cancion: Cancion; motivo: string }[] {
  const propias = sugerencias[c.id]?.map((s) => ({ cancion: porId(s.id), motivo: s.motivo })).filter((s) => s.cancion)
  if (propias?.length) return propias.slice(0, 3)
  // Mientras la banda no curó todas: mismo disco + temas de la selección.
  const mismoDisco = canciones.find((x) => x.discoId === c.discoId && x.id !== c.id)
  const otras = seleccion.items.filter((x) => x.id !== c.id && x.id !== mismoDisco?.id).slice(0, mismoDisco ? 2 : 3)
  return [
    ...(mismoDisco ? [{ cancion: mismoDisco, motivo: 'Del mismo disco' }] : []),
    ...otras.map((x, i) => ({ cancion: x, motivo: i === 0 ? 'Mismo clima' : 'De la selección' })),
  ]
}

export const dominio = 'labanderola.uy'
export const urlTema = (c: Cancion) => `${dominio}/temas/${c.slug}`

export const formatoDuracion = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** Búsqueda por nombre de tema o de disco. */
export function buscar(q: string) {
  const n = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()
  const k = n(q)
  if (!k) return { temas: [] as Cancion[], discos: [] as Disco[] }
  return { temas: canciones.filter((c) => n(c.titulo).includes(k)), discos: discos.filter((d) => n(d.titulo).includes(k)) }
}
