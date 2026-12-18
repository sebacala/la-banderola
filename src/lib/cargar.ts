import { aplicarDatos } from '../data'
import { supabase } from './supabase'

const TABLAS = [
  'banda', 'integrante', 'lanzamiento', 'cancion', 'seleccion', 'item_seleccion',
  'sugerencia', 'valor', 'influencia', 'enlace_oficial', 'video_presentacion',
] as const

/** Trae el contenido del recorrido desde Supabase (operaciones obtenerPortada, listarSeleccion… de la T02). */
export async function cargarDatos(): Promise<'supabase' | 'local'> {
  if (!supabase) return 'local'
  const db = supabase
  const res = await Promise.all(TABLAS.map((t) => db.from(t).select('*')))
  const fallo = res.find((r) => r.error)
  if (fallo?.error) throw new Error(fallo.error.message)
  const datos = Object.fromEntries(TABLAS.map((t, i) => [t, res[i].data ?? []]))
  if (!datos.banda.length) throw new Error('La base no tiene datos de la banda')
  aplicarDatos(datos)
  return 'supabase'
}
