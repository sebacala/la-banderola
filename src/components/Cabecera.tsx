import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { banda } from '../data'
import { href, type Ruta } from '../router'
import { useHojas } from './Hojas'

const items = [
  { nombre: 'inicio', texto: 'Inicio', href: href.inicio },
  { nombre: 'musica', texto: 'Música', href: href.musica },
  { nombre: 'banda', texto: 'La banda', href: href.banda },
  { nombre: 'buscar', texto: 'Buscar', href: href.buscar() },
] as const

export function Cabecera({ ruta }: { ruta: Ruta }) {
  const { abrirSeguir } = useHojas()
  const [menu, setMenu] = useState(false)
  const actual = (n: string) => ruta.nombre === n || (n === 'musica' && (ruta.nombre === 'esencial' || ruta.nombre === 'tema'))
  useEffect(() => setMenu(false), [ruta])
  useEffect(() => {
    if (!menu) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [menu])

  return (
    <header className="cabecera">
      <div className="contenedor">
        <a className="marca" href={href.inicio}>{banda.nombre}</a>
        <nav className="nav" aria-label="Principal">
          {items.map((i) => (
            <a key={i.nombre} href={i.href} className="solo-escritorio" aria-current={actual(i.nombre) ? 'page' : undefined}>{i.texto}</a>
          ))}
          <button type="button" className="link-nav boton-borde solo-escritorio" onClick={abrirSeguir}>Seguir a la banda</button>
          <a href={href.buscar()} className="solo-movil" >Buscar</a>
          <button type="button" className="link-nav solo-movil" aria-expanded={menu} aria-controls="menu-movil" onClick={() => setMenu((m) => !m)}>
            {menu ? <X size={18} aria-hidden style={{ marginRight: 4 }} /> : null}Menú
          </button>
        </nav>
      </div>
      {menu && (
        <nav id="menu-movil" className="menu-movil solo-movil" aria-label="Menú">
          <ul>
            {items.map((i) => <li key={i.nombre}><a href={i.href} aria-current={actual(i.nombre) ? 'page' : undefined}>{i.texto}</a></li>)}
            <li><button type="button" onClick={() => { setMenu(false); abrirSeguir() }}>Seguir a la banda</button></li>
          </ul>
        </nav>
      )}
    </header>
  )
}
