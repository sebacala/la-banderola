import { RefreshCw } from 'lucide-react'
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { cargarDatos } from '../lib/cargar'
import { aceptarMedicion, consentimiento, medicionDisponible, rechazarMedicion } from '../lib/medicion'

/** Carga los datos de Supabase antes de mostrar la web. Si falla, ofrece reintentar (caso de recuperación). */
export function Arranque({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<'cargando' | 'listo' | 'error'>('cargando')
  const [detalle, setDetalle] = useState('')
  const cargar = useCallback(() => {
    setEstado('cargando')
    cargarDatos().then(() => setEstado('listo')).catch((e: Error) => { setDetalle(e.message); setEstado('error') })
  }, [])
  useEffect(() => { cargar() }, [cargar])

  if (estado === 'listo') return <>{children}<Consentimiento /></>
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      {estado === 'cargando' ? (
        <div aria-busy="true" aria-live="polite" style={{ display: 'grid', gap: 12, width: 'min(360px, 100%)' }}>
          <span className="marca">La Banderola</span>
          <div className="skeleton" style={{ height: 160, borderRadius: 10 }} />
          <div className="skeleton" style={{ height: 14, width: '70%' }} />
          <div className="skeleton" style={{ height: 14, width: '45%' }} />
          <span className="sr-only">Cargando la web de La Banderola…</span>
        </div>
      ) : (
        <div className="vacio" role="alert">
          <span className="marca">La Banderola</span>
          <h1 className="h-2xl">No pudimos cargar la música</h1>
          <p className="texto-sm" style={{ maxWidth: 320 }}>Revisá tu conexión e intentá de nuevo.</p>
          <button type="button" className="btn btn-primario" onClick={cargar}><RefreshCw size={15} aria-hidden /> Reintentar</button>
          <span className="nota">{detalle}</span>
        </div>
      )}
    </div>
  )
}

/** Consentimiento para medir la visita (Ley 18.331). Sin «sí», no se registra nada. */
function Consentimiento() {
  const [visible, setVisible] = useState(() => medicionDisponible() && consentimiento() === null)
  if (!visible) return null
  return (
    <div className="consentimiento" role="region" aria-label="Medición anónima">
      <p className="texto-sm" style={{ color: 'var(--foreground)' }}>
        ¿Nos dejás medir tu visita de forma <b>anónima</b>? Guardamos qué escuchás y si seguís a la banda, sin datos personales.
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" className="btn btn-borde" onClick={() => { rechazarMedicion(); setVisible(false) }}>No, gracias</button>
        <button type="button" className="btn btn-primario" onClick={() => { aceptarMedicion(); setVisible(false) }}>Sí, medir</button>
      </div>
    </div>
  )
}
