import { useEffect, useState } from 'react'

/**
 * Router por hash (#/ruta). Funciona en GitHub Pages sin configurar el servidor
 * y al recargar cualquier página. El reproductor vive fuera de las rutas, así que
 * la música sigue sonando al cambiar de sección (CT-2).
 */
export type Ruta =
  | { nombre: 'musica' }
  | { nombre: 'tema'; slug: string }
  | { nombre: 'banda' }
  | { nombre: 'componente' }

function leer(): Ruta {
  const h = window.location.hash.replace(/^#\/?/, '')
  const [a, b] = h.split('/')
  if (a === 'temas' && b) return { nombre: 'tema', slug: decodeURIComponent(b) }
  if (a === 'banda') return { nombre: 'banda' }
  if (a === 'componente') return { nombre: 'componente' }
  return { nombre: 'musica' }
}

export function useRuta() {
  const [ruta, setRuta] = useState<Ruta>(leer)
  useEffect(() => {
    const on = () => {
      setRuta(leer())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return ruta
}

export const href = {
  musica: '#/',
  tema: (slug: string) => `#/temas/${slug}`,
  banda: '#/banda',
  componente: '#/componente',
}
