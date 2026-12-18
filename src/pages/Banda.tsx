import { ArrowUpRight, Play } from 'lucide-react'
import { banda, influencias, integrantes } from '../data'
import { BloqueSeguir, Valores, VideoPresentacion } from '../components/Piezas'

/** 09 · La banda (US-01.04): integrantes, valores e influencias (S1-03-01). */
export function Banda() {
  return (
    <div className="contenedor">
      <section className="portada" aria-labelledby="banda-h1">
        <div className="foto" role="img" aria-label="Foto grupal con los cuatro integrantes (marcador: falta la foto real)">Foto grupal con los cuatro integrantes<br />+ texto alternativo</div>
        <div className="pila" style={{ gap: 10 }}>
          <span className="eyebrow">La banda</span>
          <h1 id="banda-h1" className="h-4xl">Conocé a la banda</h1>
          <p className="texto-sm">{banda.presentacion} <span>{banda.ordenFoto}</span></p>
        </div>
      </section>

      <section className="seccion pila" aria-labelledby="quienes">
        <h2 id="quienes" className="h-3xl">Quiénes somos</h2>
        <ul className="integrantes">
          {integrantes.map((i) => (
            <li key={i.nombre}>
              <div className="foto" role="img" aria-label={`Retrato de ${i.nombre} (marcador)`}>Retrato<br />+ texto alternativo</div>
              <b>{i.nombre}</b><span>{i.rol}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="seccion dos-col">
        <div className="pila" style={{ gap: 40, alignContent: 'start' }}>
          <Valores />
          <VideoPresentacion titulo="h3" />
        </div>
        <section className="pila" style={{ alignContent: 'start' }} aria-labelledby="influ-t">
          <span className="eyebrow">Elegidas por la banda</span>
          <h2 id="influ-t" className="h-3xl">Nuestras influencias</h2>
          <p className="texto-sm">Los artistas que nos formaron y por qué.</p>
          <ul className="influencias">
            {influencias.map((i) => (
              <li key={i.nombre} className="influencia">
                <b>{i.nombre}{i.sueneA && <span className="chip" style={{ padding: '2px 8px' }}>En «Suena a»</span>}</b>
                <span className="nota" style={{ fontSize: 13 }}>{i.motivo}</span>
                <a className="link" href={i.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13 }} aria-label={`Escuchar a ${i.nombre} (se abre en Spotify)`}>Escuchar <ArrowUpRight size={13} aria-hidden /></a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primario" style={{ justifySelf: 'start' }} href="https://open.spotify.com/" target="_blank" rel="noopener noreferrer">
            <Play size={15} aria-hidden /> Escuchar la playlist de influencias
          </a>
        </section>
      </div>

      <div style={{ padding: '8px 0 48px' }}>
        <BloqueSeguir titulo={`Seguí a ${banda.nombre}`} bajada="Elegí tu plataforma, con un toque." todas ancho />
      </div>
    </div>
  )
}
