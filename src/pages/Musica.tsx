import { ArrowRight } from 'lucide-react'
import { loEsencial, seleccion } from '../data'
import { href as rutas } from '../router'
import { href } from '../router'
import { AvisoFragmentos, BloqueSeguir, ListaSeleccion } from '../components/Piezas'

/** 03 · Empezá por acá (US-01.02, S1-02-01 ★): reproducción continua sin registro. */
export function Musica() {
  return (
    <div className="contenedor" style={{ maxWidth: 720 }}>
      <div style={{ padding: '32px 0 24px' }}>
        {seleccion.visible ? <ListaSeleccion titulo="h1" /> : (
          <div className="vacio"><h1 className="h-4xl">Pronto, una selección para empezar</h1><p className="texto-sm">Mientras tanto, buscá un tema.</p><a className="btn btn-primario" href={rutas.buscar()}>Buscar un tema</a></div>
        )}
        <p style={{ margin: '16px 0 0' }}>
          <a className="link" href={href.esencial}>¿Preferís escucharla en Spotify? Abrí «{loEsencial.nombre}» <ArrowRight size={14} aria-hidden /></a>
        </p>
      </div>
      <div style={{ padding: '16px 0 48px' }}>
        <BloqueSeguir titulo="¿Te gustó lo que escuchaste?" />
      </div>
    </div>
  )
}

/** 04 · «Lo esencial» embebida (S1-02-03): alternativa técnica con el reproductor de la plataforma. */
export function Esencial() {
  return (
    <div className="contenedor" style={{ maxWidth: 720 }}>
      <section className="pila" style={{ padding: '32px 0 24px' }} aria-labelledby="esencial-t">
        <div className="lista-cabecera"><span className="eyebrow">La selección</span><span>{String(loEsencial.cantidad).padStart(2, '0')} temas</span></div>
        <h1 id="esencial-t" className="h-4xl">{loEsencial.nombre}</h1>
        <p className="texto">{loEsencial.descripcion}</p>
        {loEsencial.embedUrl ? (
          <iframe title={`Playlist «${loEsencial.nombre}» en Spotify`} src={loEsencial.embedUrl} height={352} style={{ width: '100%', border: 0, borderRadius: 12 }} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
        ) : (
          <div className="video" style={{ aspectRatio: 'auto', height: 352 }} role="img" aria-label="Lugar del reproductor de Spotify (pendiente del enlace oficial)">
            <div style={{ textAlign: 'center', display: 'grid', gap: 6 }}>
              <span>Reproductor de Spotify / Bandcamp</span>
              <span style={{ color: 'var(--media-foreground-muted)', fontSize: 13 }}>iframe embebido · embed_url · 352 px de alto</span>
            </div>
          </div>
        )}
        <AvisoFragmentos>Sin sesión en Spotify solo suenan fragmentos de 30 s. Iniciá sesión para escuchar los temas completos.</AvisoFragmentos>
      </section>
      <div style={{ padding: '16px 0 48px' }}>
        <BloqueSeguir titulo="Guardala en tu plataforma" />
      </div>
    </div>
  )
}
