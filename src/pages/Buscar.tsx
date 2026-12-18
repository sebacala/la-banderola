import { SearchX, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { buscar, canciones, discos, seleccion, type Cancion } from '../data'
import { href } from '../router'
import { DiscoFila, FilaTema, Motivo } from '../components/Piezas'

/** «Del mismo disco»: la pista anterior, la que abre el disco y una más (US-01.03). */
function delMismoDisco(c: Cancion) {
  const delDisco = canciones.filter((x) => x.discoId === c.discoId && x.id !== c.id).sort((a, b) => a.pista - b.pista)
  const anterior = delDisco.filter((x) => x.pista < c.pista).pop()
  const abre = delDisco.find((x) => x.pista === 1)
  const elegidas: { cancion: Cancion; motivo: string }[] = []
  if (anterior) elegidas.push({ cancion: anterior, motivo: 'Pista anterior' })
  if (abre && abre.id !== anterior?.id) elegidas.push({ cancion: abre, motivo: 'Abre el disco' })
  for (const x of delDisco) if (elegidas.length < 3 && !elegidas.some((e) => e.cancion.id === x.id)) elegidas.push({ cancion: x, motivo: `Pista ${x.pista}` })
  return elegidas
}

/** 05 · Buscar tema (resultados) y 06 · Sin resultados. */
export function Buscar({ q }: { q: string }) {
  const [texto, setTexto] = useState(q)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => { input.current?.focus() }, [])
  useEffect(() => setTexto(q), [q])

  const cambiar = (v: string) => {
    setTexto(v)
    history.replaceState(null, '', href.buscar(v))
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }

  const r = buscar(q)
  const hay = r.temas.length + r.discos.length > 0
  const principal = r.temas[0]
  const relacionados = principal ? delMismoDisco(principal) : []
  const paraEmpezar = (seleccion.items.length ? [seleccion.items[0], seleccion.items[2]] : canciones.slice(0, 2)).filter(Boolean)

  return (
    <div className="contenedor">
      <div className="pila" style={{ paddingTop: 24, gap: 10 }}>
        <span className="eyebrow">Buscar</span>
        <h1 className="h-4xl">Buscá un tema</h1>
        <form role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="buscador">
            <Search size={16} aria-hidden />
            <span className="sr-only">Buscar un tema o un disco</span>
            <input ref={input} type="search" value={texto} onChange={(e) => cambiar(e.target.value)} aria-describedby="buscar-ayuda" placeholder="Ej.: la orilla" />
          </label>
        </form>
        <p id="buscar-ayuda" className="nota">Por nombre de tema o de disco</p>
      </div>

      <div aria-live="polite" className="sr-only">{q ? (hay ? `${r.temas.length} temas y ${r.discos.length} discos` : `No encontramos temas con «${q}»`) : ''}</div>

      {q && !hay && (
        <div style={{ paddingBottom: 48 }}>
          <div className="vacio">
            <span className="icono"><SearchX size={20} aria-hidden /></span>
            <h2 className="h-xl" style={{ maxWidth: 300 }}>No encontramos temas con «{q}»</h2>
            <p className="texto-sm" style={{ maxWidth: 300 }}>Revisá cómo está escrito o probá con el nombre de un disco.</p>
            <button type="button" className="btn btn-oscuro" onClick={() => { cambiar(''); input.current?.focus() }}>Limpiar búsqueda</button>
            <a className="btn btn-fantasma" href={href.musica}>Ir a «{seleccion.nombre}»</a>
          </div>
          <section className="pila" style={{ maxWidth: 560 }} aria-labelledby="empezar-t">
            <h2 id="empezar-t" className="h-2xl">Para empezar</h2>
            <ul className="lista">{paraEmpezar.map((c) => <li key={c.id}><FilaTema cancion={c} cola={paraEmpezar} /></li>)}</ul>
          </section>
        </div>
      )}

      {hay && (
        <div className="resultados">
          <div className="pila" style={{ gap: 12 }}>
            {r.temas.length > 0 && (
              <section aria-labelledby="r-temas">
                <h2 id="r-temas" className="nota" style={{ textTransform: 'uppercase', fontWeight: 500 }}>Temas · {r.temas.length}</h2>
                <ul className="lista" style={{ marginTop: 8 }}>
                  {r.temas.map((c) => {
                    const d = discos.find((x) => x.id === c.discoId)!
                    return <li key={c.id}><FilaTema cancion={c} cola={r.temas} /><p className="nota" style={{ margin: '0 8px 8px' }}>Pista {c.pista} de {d.pistas} del álbum «{d.titulo}»</p></li>
                  })}
                </ul>
              </section>
            )}
            {r.discos.length > 0 && (
              <section aria-labelledby="r-discos">
                <h2 id="r-discos" className="nota" style={{ textTransform: 'uppercase', fontWeight: 500 }}>Discos · {r.discos.length}</h2>
                <ul className="lista" style={{ marginTop: 12, gap: 12 }}>{r.discos.map((d) => <li key={d.id}><DiscoFila disco={d} /></li>)}</ul>
              </section>
            )}
          </div>
          {relacionados.length > 0 && (
            <aside className="tarjeta" aria-labelledby="mismo-disco">
              <h2 id="mismo-disco" className="h-xl">Del mismo disco</h2>
              {relacionados.map((x) => (
                <div key={x.cancion.id}><Motivo>{x.motivo}</Motivo><FilaTema cancion={x.cancion} cola={relacionados.map((y) => y.cancion)} /></div>
              ))}
            </aside>
          )}
        </div>
      )}

      {!q && (
        <section className="pila" style={{ maxWidth: 560, padding: '24px 0 48px' }} aria-labelledby="empezar-t2">
          <h2 id="empezar-t2" className="h-2xl">Para empezar</h2>
          <ul className="lista">{paraEmpezar.map((c) => <li key={c.id}><FilaTema cancion={c} cola={paraEmpezar} /></li>)}</ul>
        </section>
      )}
    </div>
  )
}
