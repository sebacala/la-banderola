import { RefreshCw } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { canciones, enlacesOficiales } from '../data'
import { supabase } from '../lib/supabase'
import { visitanteId } from '../lib/medicion'

type Visitante = { id_anonimo: string; es_nuevo: boolean; origen: string; tarjeta_origen_id: string | null; dispositivo: string; ancho_pantalla: number; fecha_primera_visita: string }
type Evento = { id: string; visitante_id: string; tipo: string; objeto_tipo: string; objeto_id: string; seccion: string; fecha_hora: string }
type Tarjeta = { id: string; cancion_id: string; canal: string }

const nombreTipo: Record<string, [string, string]> = {
  ver_video: ['Ver video', '#eab308'], play: ['Reproducir', '#737373'], tema_completo: ['Tema completo', '#15803d'],
  error_reproduccion: ['Error de reproducción', '#b91c1c'], compartir: ['Compartir', '#1d4ed8'], clic_seguir: ['Clic en Seguir', '#6d28d9'],
}
const nombreSeccion: Record<string, string> = { portada: 'Portada', empeza_por_aca: 'Empezá por acá', pagina_cancion: 'Página de canción', lo_esencial: 'Lo esencial', buscar: 'Buscar', la_banda: 'La banda' }
const nombreOrigen: Record<string, string> = { bio_instagram: 'Bio de Instagram', playlist: 'Playlist', tarjeta: 'Tarjeta compartida', busqueda: 'Búsqueda', directo: 'Directo' }
const canal: Record<string, string> = { whatsapp: 'WhatsApp', instagram_stories: 'Stories', otro: 'Link' }
const fecha = (iso: string) => new Date(iso).toLocaleString('es-UY', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'America/Montevideo' })
const pct = (n: number, d: number) => (d ? `${(Math.round((n / d) * 1000) / 10).toLocaleString('es-UY')} %` : '—')

/** Panel de métricas PoC (interno) · experimento OST-01 — lee Visitante y Evento de Supabase. */
export function Panel() {
  const [datos, setDatos] = useState<{ v: Visitante[]; e: Evento[]; t: Tarjeta[] } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const yo = visitanteId()
  const [elegido, setElegido] = useState<string | null>(null)

  const cargar = useCallback(async () => {
    if (!supabase) { setError('La web no está conectada a Supabase.'); return }
    setError(null)
    const [v, e, t] = await Promise.all([
      supabase.from('visitante').select('*').order('fecha_primera_visita', { ascending: false }),
      supabase.from('evento').select('*').order('fecha_hora', { ascending: true }),
      supabase.from('tarjeta_compartir').select('id,cancion_id,canal'),
    ])
    const f = v.error ?? e.error ?? t.error
    if (f) { setError(f.message); return }
    setDatos({ v: v.data as Visitante[], e: e.data as Evento[], t: t.data as Tarjeta[] })
  }, [])
  useEffect(() => { void cargar() }, [cargar])

  if (error) return <div className="contenedor vacio"><h1 className="h-4xl">No se pudo leer la base</h1><p className="texto-sm">{error}</p><button className="btn btn-primario" type="button" onClick={cargar}><RefreshCw size={15} aria-hidden /> Reintentar</button></div>
  if (!datos) return <div className="contenedor" style={{ padding: 48 }} aria-busy="true"><p className="texto-sm">Cargando métricas…</p></div>

  const { v, e, t } = datos
  const nuevos = v.filter((x) => x.es_nuevo)
  const hizo = (id: string, tipo: string) => e.some((x) => x.visitante_id === id && x.tipo === tipo)
  const temas = (id: string) => new Set(e.filter((x) => x.visitante_id === id && x.tipo === 'play').map((x) => x.objeto_id)).size
  const kpis = [
    { t: '% de visitantes nuevos que siguen a la banda', v: pct(nuevos.filter((x) => hizo(x.id_anonimo, 'clic_seguir')).length, nuevos.length), n: 'Resultado a mover', fuerte: true },
    { t: 'Escucharon 2 o más temas', v: pct(v.filter((x) => temas(x.id_anonimo) >= 2).length, v.length), n: 'Criterio (2)' },
    { t: 'Compartieron un tema', v: pct(v.filter((x) => hizo(x.id_anonimo, 'compartir')).length, v.length), n: 'Criterio (3)' },
    { t: 'Vieron el video', v: pct(v.filter((x) => hizo(x.id_anonimo, 'ver_video')).length, v.length), n: 'ver_video' },
  ]
  const objeto = (ev: Evento) => {
    if (ev.objeto_tipo === 'cancion') return canciones.find((c) => c.id === ev.objeto_id)?.titulo ?? ev.objeto_id
    if (ev.objeto_tipo === 'enlace') return enlacesOficiales.find((x) => x.id === ev.objeto_id)?.plataforma ?? ev.objeto_id
    if (ev.objeto_tipo === 'tarjeta') { const tj = t.find((x) => x.id === ev.objeto_id); const c = canciones.find((x) => x.id === tj?.cancion_id); return tj ? `${c?.titulo ?? tj.cancion_id} · ${canal[tj.canal]}` : ev.objeto_id }
    return 'Video de presentación'
  }
  const actual = elegido ?? (yo && v.some((x) => x.id_anonimo === yo) ? yo : v[0]?.id_anonimo)
  const eventos = e.filter((x) => x.visitante_id === actual)

  return (
    <div className="contenedor panel">
      <div className="panel-cabecera">
        <div><span className="eyebrow">Uso interno · Experimento OST-01</span><h1 className="h-4xl">Portada de descubrimiento</h1></div>
        <div className="nota" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {v.length} visitantes · {e.length} eventos · datos de Supabase
          <button type="button" className="btn btn-borde" onClick={cargar}><RefreshCw size={14} aria-hidden /> Actualizar</button>
        </div>
      </div>
      <ul className="kpis">
        {kpis.map((k) => <li key={k.t} className={k.fuerte ? 'fuerte' : ''}><span className="nota">{k.t}</span><b>{k.v}</b><span className="nota">{k.n}</span></li>)}
      </ul>
      <div className="panel-cuerpo">
        <section aria-labelledby="vis-t">
          <h2 id="vis-t" className="etiqueta">Visitantes recientes</h2>
          <ul className="visitantes">
            {v.slice(0, 6).map((x) => (
              <li key={x.id_anonimo}>
                <button type="button" aria-pressed={x.id_anonimo === actual} onClick={() => setElegido(x.id_anonimo)}>
                  <span className="nota">Visitante anónimo{x.id_anonimo === yo ? ' · vos' : ''}</span>
                  <span className="vis-id">{x.id_anonimo}</span>
                  <span className={`chip ${x.es_nuevo ? '' : 'gris'}`}>{x.es_nuevo ? 'Nuevo' : 'Recurrente'}</span>
                  <dl>
                    <dt>Origen</dt><dd>{nombreOrigen[x.origen] ?? x.origen}</dd>
                    {x.tarjeta_origen_id && <><dt>Tarjeta de origen</dt><dd>{x.tarjeta_origen_id}</dd></>}
                    <dt>Dispositivo</dt><dd>{x.dispositivo === 'movil' ? 'Móvil' : 'Escritorio'} · {x.ancho_pantalla} px</dd>
                    <dt>Primera visita</dt><dd>{fecha(x.fecha_primera_visita)}</dd>
                  </dl>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="ev-t">
          <h2 id="ev-t" className="etiqueta">Registro de eventos · {actual}</h2>
          {eventos.length === 0 ? <p className="tarjeta texto-sm">Sin eventos: entró y se fue sin escuchar (abandono).</p> : (
            <div className="tabla-scroll">
              <table className="tabla">
                <thead><tr><th scope="col">Fecha y hora</th><th scope="col">Tipo</th><th scope="col">Objeto</th><th scope="col">Sección</th></tr></thead>
                <tbody>
                  {eventos.map((ev) => (
                    <tr key={ev.id}>
                      <td>{fecha(ev.fecha_hora)}</td>
                      <td><span className="punto" style={{ background: nombreTipo[ev.tipo]?.[1] }} aria-hidden />{nombreTipo[ev.tipo]?.[0] ?? ev.tipo} <span className="nota">{ev.tipo}</span></td>
                      <td><span className="chip gris">{ev.objeto_tipo}</span> {objeto(ev)}</td>
                      <td>{nombreSeccion[ev.seccion] ?? ev.seccion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
