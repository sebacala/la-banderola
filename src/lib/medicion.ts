import { supabase } from './supabase'

/**
 * Medición del resultado del OST (% de visitantes nuevos que siguen a la banda).
 * Visitante y Evento no guardan datos personales; igual se piden con consentimiento
 * previo (Ley 18.331, pendiente anotado en la T02). Sin «sí», no se registra nada.
 */
type Tipo = 'play' | 'tema_completo' | 'error_reproduccion' | 'clic_seguir' | 'compartir' | 'ver_video'
type Objeto = 'cancion' | 'enlace' | 'tarjeta' | 'video'

const K_CONSENT = 'lb-medicion'
const K_VISITANTE = 'lb-visitante'

function leer(k: string) { try { return localStorage.getItem(k) } catch { return null } }
function guardar(k: string, v: string) { try { localStorage.setItem(k, v) } catch { /* modo privado */ } }

export const medicionDisponible = () => !!supabase
export const consentimiento = () => leer(K_CONSENT) as 'si' | 'no' | null
export const visitanteId = () => leer(K_VISITANTE)

let alta: Promise<unknown> | null = null

function origen(): { origen: string; tarjeta: string | null } {
  const q = new URLSearchParams(window.location.search + '&' + (window.location.hash.split('?')[1] ?? ''))
  const o = q.get('origen')
  if (o?.startsWith('TAR-')) return { origen: 'tarjeta', tarjeta: o }
  const r = document.referrer
  if (/instagram/i.test(r)) return { origen: 'bio_instagram', tarjeta: null }
  if (/spotify|music\.youtube|bandcamp/i.test(r)) return { origen: 'playlist', tarjeta: null }
  if (/google|bing|duckduckgo/i.test(r)) return { origen: 'busqueda', tarjeta: null }
  return { origen: 'directo', tarjeta: null }
}

/** registrarVisitante(origen, dispositivo) — T02 § 6 */
function registrarVisitante() {
  if (!supabase) return Promise.resolve()
  if (alta) return alta
  let id = visitanteId()
  const nuevo = !id
  if (!id) { id = `VIS-${crypto.randomUUID().replace(/-/g, '').slice(0, 10)}`; guardar(K_VISITANTE, id) }
  if (!nuevo) return (alta = Promise.resolve())
  const o = origen()
  const fila = {
    id_anonimo: id, es_nuevo: true, origen: o.origen, tarjeta_origen_id: o.tarjeta,
    dispositivo: window.innerWidth < 960 ? 'movil' : 'escritorio', ancho_pantalla: Math.round(window.innerWidth),
  }
  alta = Promise.resolve(supabase.from('visitante').insert(fila)).then(async ({ error }) => {
    // Si la tarjeta del enlace no existe, se registra sin atribución.
    if (error && fila.tarjeta_origen_id && supabase) await supabase.from('visitante').insert({ ...fila, origen: 'directo', tarjeta_origen_id: null })
  })
  return alta
}

export function aceptarMedicion() { guardar(K_CONSENT, 'si'); void registrarVisitante() }
export function rechazarMedicion() { guardar(K_CONSENT, 'no') }

function seccion(): string {
  const h = window.location.hash.replace(/^#\/?/, '').split('?')[0]
  if (h.startsWith('musica/lo-esencial')) return 'lo_esencial'
  if (h.startsWith('musica')) return 'empeza_por_aca'
  if (h.startsWith('temas')) return 'pagina_cancion'
  if (h.startsWith('buscar')) return 'buscar'
  if (h.startsWith('banda')) return 'la_banda'
  return 'portada'
}

/** Escribe un Evento (play, tema_completo, error_reproduccion, clic_seguir, compartir, ver_video). */
export async function registrar(tipo: Tipo, objeto_tipo: Objeto, objeto_id: string) {
  if (!supabase || consentimiento() !== 'si') return
  await registrarVisitante()
  const id = visitanteId()
  if (!id) return
  const { error } = await supabase.from('evento').insert({ visitante_id: id, tipo, objeto_tipo, objeto_id, seccion: seccion() })
  if (error) console.warn('No se pudo registrar el evento', error.message)
}

/** compartir(cancion_id, canal) — escribe Tarjeta y Evento. */
export async function registrarCompartir(cancion: { id: string; slug: string; portada: string; titulo: string }, canal: 'whatsapp' | 'instagram_stories' | 'otro', texto: string) {
  if (!supabase || consentimiento() !== 'si') return
  const { data, error } = await supabase.from('tarjeta_compartir')
    .insert({ cancion_id: cancion.id, imagen: cancion.portada, url_destino: `/#/temas/${cancion.slug}`, canal, texto_sugerido: texto })
    .select('id').single()
  if (error || !data) return
  await registrar('compartir', 'tarjeta', data.id)
}
