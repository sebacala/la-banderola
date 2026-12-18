import { useEffect, useState } from 'react'

/**
 * Router por hash (#/ruta). Funciona en GitHub Pages sin configurar el servidor y al recargar.
 * El reproductor vive fuera de las rutas: la música sigue al cambiar de sección.
 */
export type Ruta =
  | { nombre: 'inicio' }
  | { nombre: 'musica' }
  | { nombre: 'esencial' }
  | { nombre: 'buscar'; q: string }
  | { nombre: 'tema'; slug: string }
  | { nombre: 'banda' }
  | { nombre: 'componente' }
  | { nombre: 'panel' }

function leer(): Ruta {
  const h = window.location.hash.replace(/^#\/?/, '')
  const [camino, query = ''] = h.split('?')
  const [a, b] = camino.split('/')
  if (a === 'musica' && b === 'lo-esencial') return { nombre: 'esencial' }
  if (a === 'musica') return { nombre: 'musica' }
  if (a === 'buscar') return { nombre: 'buscar', q: new URLSearchParams(query).get('q') ?? '' }
  if (a === 'temas' && b) return { nombre: 'tema', slug: decodeURIComponent(b) }
  if (a === 'banda') return { nombre: 'banda' }
  if (a === 'componente') return { nombre: 'componente' }
  if (a === 'panel') return { nombre: 'panel' }
  return { nombre: 'inicio' }
}

export function useRuta() {
  const [ruta, setRuta] = useState<Ruta>(leer)
  useEffect(() => {
    const on = () => {
      const nueva = leer()
      setRuta((vieja) => {
        // Al escribir en el buscador no se vuelve arriba.
        if (!(vieja.nombre === 'buscar' && nueva.nombre === 'buscar')) window.scrollTo({ top: 0 })
        return nueva
      })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return ruta
}

export const href = {
  inicio: '#/',
  musica: '#/musica',
  esencial: '#/musica/lo-esencial',
  buscar: (q = '') => (q ? `#/buscar?q=${encodeURIComponent(q)}` : '#/buscar'),
  tema: (slug: string) => `#/temas/${slug}`,
  banda: '#/banda',
  componente: '#/componente',
  panel: '#/panel',
}
