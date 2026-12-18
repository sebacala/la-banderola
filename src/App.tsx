import { Cabecera } from './components/Cabecera'
import { Reproductor } from './components/Reproductor'
import { banda, origenDatos } from './data'
import { Banda } from './pages/Banda'
import { Buscar } from './pages/Buscar'
import { Componente } from './pages/Componente'
import { Panel } from './pages/Panel'
import { Inicio } from './pages/Inicio'
import { Esencial, Musica } from './pages/Musica'
import { Tema } from './pages/Tema'
import { href, useRuta } from './router'

export default function App() {
  const ruta = useRuta()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a href="#contenido" className="sr-only">Saltar al contenido</a>
      <Cabecera ruta={ruta} />
      <main id="contenido" style={{ flex: 1 }}>
        {ruta.nombre === 'inicio' && <Inicio />}
        {ruta.nombre === 'musica' && <Musica />}
        {ruta.nombre === 'esencial' && <Esencial />}
        {ruta.nombre === 'buscar' && <Buscar q={ruta.q} />}
        {ruta.nombre === 'tema' && <Tema slug={ruta.slug} />}
        {ruta.nombre === 'banda' && <Banda />}
        {ruta.nombre === 'panel' && <Panel />}
        {ruta.nombre === 'componente' && <div className="contenedor" style={{ padding: '24px 20px' }}><Componente /></div>}
      </main>
      <footer className="pie">
        <div className="contenedor">
          <span>{banda.nombre} · Banda uruguaya</span>
          <span>Vos elegís cuándo empieza la música.</span>
        </div>
        <div className="contenedor" style={{ marginTop: 8 }}>
          <span>Prototipo de clase · contenido de ejemplo · datos: {origenDatos === 'supabase' ? 'Supabase' : 'locales'} · <a href={href.componente}>componente Canción</a> · <a href={href.panel}>panel de métricas</a></span>
        </div>
      </footer>
      <Reproductor />
    </div>
  )
}
