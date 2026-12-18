import { Cancion } from '../components/Cancion'
import { canciones } from '../data'
import type { Estado } from '../player/PlayerContext'

const estados: Estado[] = ['reposo', 'cargando', 'reproduciendo', 'pausado', 'error']

/** Playground del componente Canción: interactivo arriba, todos los estados abajo. */
export function Componente() {
  return (
    <main style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 40, minHeight: '60vh' }}>
      <section>
        <h2 style={h2}>Canción · interactivo</h2>
        <p style={nota}>Playground del componente Canción (clase 07). Probá reproducir, pausar y tocar otro tema: solo uno suena a la vez. Abajo, todos sus estados.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' }}>
          <div style={card}>
            {canciones.slice(0, 3).map((c) => <Cancion key={c.id} cancion={c} cola={canciones} />)}
          </div>
          <div style={card}><Cancion cancion={canciones[0]} formato="pagina" cola={canciones} /></div>
        </div>
      </section>

      <section>
        <h2 style={h2}>Estados · fila</h2>
        <div style={{ ...card, display: 'grid', gap: 4 }}>
          {estados.map((e) => (
            <div key={e} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <code style={etq}>{e}</code><Cancion cancion={canciones[0]} estadoForzado={e} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={h2}>Estados · página</h2>
        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
          {estados.map((e) => (
            <div key={e} style={{ ...card, flexShrink: 0 }}>
              <code style={etq}>{e}</code>
              <Cancion cancion={canciones[0]} formato="pagina" estadoForzado={e} />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

const h2 = { fontFamily: 'var(--font-heading)', fontSize: 20, margin: '0 0 8px', color: 'var(--heading-foreground)' }
const nota = { fontSize: 13, color: 'var(--muted-foreground)', margin: '0 0 16px', maxWidth: 560 }
const card = { background: '#fff', borderRadius: 12, padding: 12, boxShadow: '0 1px 2px rgba(0,0,0,.06)' }
const etq = { fontSize: 11, color: 'var(--muted-foreground)', width: 96, display: 'inline-block' }
