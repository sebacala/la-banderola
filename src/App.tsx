import { ArrowUpRight } from 'lucide-react'
import { Reproductor } from './components/Reproductor'
import { enlacePrincipal } from './data'
import { Componente } from './pages/Componente'
import { Musica } from './pages/Musica'
import { Banda, Tema } from './pages/Otras'
import { href, useRuta } from './router'

export default function App() {
  const ruta = useRuta()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="cabecera">
        <div className="contenedor">
          <a className="marca" href={href.musica}>
            <b>La Banderola</b>
            <small className="solo-escritorio">Sitio oficial</small>
          </a>
          <nav className="nav" aria-label="Principal">
            <a href={href.musica} className="solo-escritorio" aria-current={ruta.nombre === 'musica' ? 'page' : undefined}>Música</a>
            <a href={href.banda} className="boton-borde solo-escritorio" aria-current={ruta.nombre === 'banda' ? 'page' : undefined}>Conocer la banda</a>
            <a href={enlacePrincipal.url} target="_blank" rel="noopener noreferrer" className="solo-movil" style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>
              Sitio oficial <ArrowUpRight size={12} aria-hidden />
            </a>
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {ruta.nombre === 'musica' && <Musica />}
        {ruta.nombre === 'tema' && <Tema slug={ruta.slug} />}
        {ruta.nombre === 'banda' && <Banda />}
        {ruta.nombre === 'componente' && <div className="contenedor" style={{ padding: '24px 20px' }}><Componente /></div>}
      </main>

      <Reproductor />

      <footer className="pie">
        <div className="contenedor">
          <span>LA BANDEROLA · BANDA URUGUAYA</span>
          <span>Prototipo de clase · contenido de ejemplo · <a href={href.componente}>componente Canción</a></span>
        </div>
      </footer>
    </div>
  )
}
