import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../config'

/**
 * Conexión con Supabase. La URL y la clave pública («anon» / publishable) salen de
 * las variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY o, si no están, de src/config.ts.
 * La clave pública está pensada para ir en el navegador: lo que protege los datos son las
 * políticas RLS de supabase/schema.sql (lectura del contenido, solo inserción de medición).
 * Sin configuración, la web usa los datos locales de src/data.ts (p. ej. en Figma Make).
 */
const url = import.meta.env.VITE_SUPABASE_URL || SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || SUPABASE_ANON_KEY

export const supabase: SupabaseClient | null = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null
