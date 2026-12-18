import { Play } from 'lucide-react'
import { banda, canciones, seleccion } from '../data'
import { usePlayer } from '../player/PlayerContext'
import { useHojas } from '../components/Hojas'
import { BloqueSeguir, ListaSeleccion, Valores, VideoPresentacion } from '../components/Piezas'

/** 01 · Portada (US-01.01, S1-01-01 ★) — incluye 02 · Video terminado. */
export function Inicio() {
  const p = usePlayer()
  const { abrirSeguir } = useHojas()
  const destacada = seleccion.items[0] ?? canciones[0]
  const cola = seleccion.items.length ? seleccion.items : canciones

  return (
    <>
      <div className="contenedor">
        {/* S1-01-01 · Portada en 10 segundos: nombre, origen, género, «Suena a…» y escuchar antes de los 844 px */}
        <section className="portada" aria-labelledby="banda-t">
          <div className="foto" role="img" aria-label={`${banda.fotoAlt} (marcador: falta la foto real)`}>Foto principal de la banda<br />+ texto alternativo</div>
          <div className="pila" style={{ gap: 14 }}>
            <p className="origen"><span>{banda.origen}</span><span aria-hidden>·</span><span>{banda.genero}</span></p>
            <h1 id="banda-t" className="h-portada">{banda.nombre}</h1>
            <p className="texto">{banda.frase}</p>
            {banda.sueneA && <span className="chip" style={{ justifySelf: 'start' }}>{banda.sueneA}</span>}
          </div>
        </section>
        <div className="acciones-portada" style={{ paddingBottom: 32 }}>
          <button type="button" className="btn btn-primario" onClick={() => p.reproducir(destacada, cola)}>
            <Play size={15} aria-hidden /> Escuchar «{destacada.titulo}»
          </button>
          <button type="button" className="btn btn-borde" onClick={abrirSeguir}>Seguir a la banda</button>
          <p className="nota">Sin registro · el audio empieza cuando vos elegís</p>
        </div>
      </div>

      <div className="contenedor trio">
        <div className="seccion"><VideoPresentacion /></div>
        <div className="seccion"><Valores /></div>
        {seleccion.visible && <div className="seccion"><ListaSeleccion /></div>}
      </div>

      <div className="contenedor" style={{ padding: '8px 20px 48px' }}>
        <BloqueSeguir titulo="¿Te quedaste con ganas?" bajada="Seguinos en la plataforma donde ya escuchás música." verTodas={abrirSeguir} ancho />
      </div>
    </>
  )
}
