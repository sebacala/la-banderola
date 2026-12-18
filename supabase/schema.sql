-- ============================================================================
-- 5W—LaBanderola · Estructura de la base (Supabase / PostgreSQL)
-- Fuente: modelo de datos de la Tarea 02 (calabria_sebastian_modelo_datos.md)
-- 14 entidades · claves en texto (BAN-01, CAN-01…) como en el modelo.
-- Agregados en la Tarea 04 (marcados con «T04»):
--   · lanzamiento.cantidad_pistas y cancion.numero_pista → «Pista 8 de 8» (pantalla 05)
--   · evento.seccion suma 'buscar' y 'la_banda' (rutas nuevas de las pantallas JTBD 01)
-- Reproducible: borra y vuelve a crear todo. Ejecutar antes de seed.sql.
-- ============================================================================

drop table if exists evento, visitante, tarjeta_compartir, video_presentacion, enlace_oficial,
  influencia, valor, sugerencia, item_seleccion, seleccion, cancion, lanzamiento, integrante, banda cascade;

-- 01 · Banda ⭐
create table banda (
  id                text primary key,
  nombre            text not null,
  frase_identidad   text not null check (char_length(frase_identidad) <= 120),
  origen            text not null,
  genero            text not null,
  foto_principal    text not null,
  foto_alt          text not null,
  etiqueta_afinidad text                       -- derivado de las 2 influencias destacadas
);

-- 02 · Integrante
create table integrante (
  id        text primary key,
  banda_id  text not null references banda(id) on delete cascade,
  nombre    text not null,
  rol       text not null,
  foto      text,
  foto_alt  text,
  orden     int  not null,
  check (foto is null or foto_alt is not null)
);

-- 03 · Lanzamiento ⭐
create table lanzamiento (
  id                text primary key,
  banda_id          text not null references banda(id) on delete cascade,
  titulo            text not null,
  tipo              text not null check (tipo in ('album', 'ep', 'single', 'colaboracion')),
  anio              int  not null check (anio between 1900 and 2100),
  portada           text,                      -- null → la interfaz usa la foto de la banda
  es_representativo boolean not null default false,
  cantidad_pistas   int check (cantidad_pistas > 0)   -- T04
);
-- Solo un lanzamiento representativo por banda.
create unique index lanzamiento_un_representativo on lanzamiento (banda_id) where es_representativo;

-- 04 · Canción ⭐
create table cancion (
  id                 text primary key,
  lanzamiento_id     text not null references lanzamiento(id) on delete cascade,
  titulo             text not null,
  slug               text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  duracion           int  not null check (duracion > 0),        -- segundos
  numero_pista       int  check (numero_pista > 0),              -- T04
  audio_url          text,
  embed_url          text,
  enlaces_plataforma jsonb not null check (jsonb_typeof(enlaces_plataforma) = 'object' and enlaces_plataforma <> '{}'::jsonb)
  -- Regla T02: sin audio_url ni embed_url solo se puede abrir afuera (estado «error recuperable»).
);

-- 05 · Selección ⭐
create table seleccion (
  id                    text primary key,
  banda_id              text not null references banda(id) on delete cascade,
  nombre                text not null,
  descripcion           text not null check (char_length(descripcion) <= 140),
  estado                text not null check (estado in ('borrador', 'publicada', 'archivada')),
  modo                  text not null check (modo in ('propia', 'embebida')),
  embed_url             text,
  aviso_fragmentos      boolean not null default false,
  reproduccion_continua boolean not null default true,
  check (modo <> 'embebida' or embed_url is not null)
);

-- 06 · Ítem de selección ⭐ (N:M Selección ↔ Canción)
create table item_seleccion (
  seleccion_id text not null references seleccion(id) on delete cascade,
  cancion_id   text not null references cancion(id) on delete cascade,
  orden        int  not null check (orden > 0),
  primary key (seleccion_id, cancion_id),
  unique (seleccion_id, orden)
);

-- 07 · Sugerencia (autorrelación Canción → Canción)
create table sugerencia (
  id                  text primary key,
  cancion_origen_id   text not null references cancion(id) on delete cascade,
  cancion_sugerida_id text not null references cancion(id) on delete cascade,
  motivo              text,
  orden               int  not null check (orden between 1 and 3),
  check (cancion_origen_id <> cancion_sugerida_id),
  unique (cancion_origen_id, orden)
);

-- 08 · Valor
create table valor (
  id                 text primary key,
  banda_id           text not null references banda(id) on delete cascade,
  texto              text not null,
  aprobado_por_banda boolean not null default false,   -- false → no se publica
  orden              int  not null
);

-- 09 · Influencia
create table influencia (
  id                    text primary key,
  banda_id              text not null references banda(id) on delete cascade,
  artista               text not null,
  motivo                text not null,
  enlace_escucha        text,
  destacada_en_etiqueta boolean not null default false,
  orden                 int  not null
);

-- 10 · Enlace oficial ⭐
create table enlace_oficial (
  id          text primary key,
  banda_id    text not null references banda(id) on delete cascade,
  plataforma  text not null check (plataforma in ('spotify', 'instagram', 'youtube', 'bandcamp')),
  url         text not null,
  texto_boton text not null,
  es_principal boolean not null default false,
  orden       int not null default 1
);
create unique index enlace_un_principal on enlace_oficial (banda_id) where es_principal;

-- 11 · Video de presentación (1 : 0..1 con Banda)
create table video_presentacion (
  id                  text primary key,
  banda_id            text not null unique references banda(id) on delete cascade,
  url                 text not null,
  duracion            int  not null check (duracion between 1 and 30),
  subtitulos          text not null,
  poster              text not null,
  autoplay_silenciado boolean not null default true check (autoplay_silenciado)
);

-- 12 · Tarjeta para compartir
create table tarjeta_compartir (
  id             text primary key default ('TAR-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  cancion_id     text not null references cancion(id) on delete cascade,
  imagen         text not null,
  url_destino    text not null,
  canal          text not null check (canal in ('whatsapp', 'instagram_stories', 'otro')),
  texto_sugerido text not null
);

-- 13 · Visitante ⭐ (solo medición, sin datos personales — Ley 18.331)
create table visitante (
  id_anonimo           text primary key check (id_anonimo ~ '^VIS-'),
  es_nuevo             boolean not null default true,
  origen               text not null check (origen in ('bio_instagram', 'playlist', 'tarjeta', 'busqueda', 'directo')),
  tarjeta_origen_id    text references tarjeta_compartir(id) on delete set null,
  dispositivo          text not null check (dispositivo in ('movil', 'escritorio')),
  ancho_pantalla       int  not null check (ancho_pantalla between 200 and 4000),
  fecha_primera_visita timestamptz not null default now(),
  check (origen = 'tarjeta' or tarjeta_origen_id is null)
);

-- 14 · Evento ⭐ (solo medición; relación polimórfica objeto_tipo + objeto_id)
create table evento (
  id           text primary key default ('EVE-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
  visitante_id text not null references visitante(id_anonimo) on delete cascade,
  tipo         text not null check (tipo in ('play', 'tema_completo', 'error_reproduccion', 'clic_seguir', 'compartir', 'ver_video')),
  objeto_tipo  text not null check (objeto_tipo in ('cancion', 'enlace', 'tarjeta', 'video')),
  objeto_id    text not null,
  seccion      text not null check (seccion in ('portada', 'empeza_por_aca', 'pagina_cancion', 'lo_esencial', 'buscar', 'la_banda')),
  fecha_hora   timestamptz not null default now(),
  -- Correspondencia tipo ↔ objeto (T02, sección 4)
  check (
    (tipo in ('play', 'tema_completo', 'error_reproduccion') and objeto_tipo = 'cancion') or
    (tipo = 'clic_seguir' and objeto_tipo = 'enlace') or
    (tipo = 'compartir'   and objeto_tipo = 'tarjeta') or
    (tipo = 'ver_video'   and objeto_tipo = 'video')
  )
);
create index evento_visitante on evento (visitante_id, fecha_hora desc);

-- ── Seguridad (Row Level Security) ──────────────────────────────────────────
-- Contenido: lectura pública. Medición: la web inserta y lee (datos anónimos);
-- nadie puede editar ni borrar desde la web.
do $$
declare t text;
begin
  foreach t in array array['banda','integrante','lanzamiento','cancion','seleccion','item_seleccion',
                           'sugerencia','valor','influencia','enlace_oficial','video_presentacion',
                           'tarjeta_compartir','visitante','evento'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "lectura publica" on %I for select to anon, authenticated using (true)', t);
  end loop;
end $$;

create policy "la web registra tarjetas"   on tarjeta_compartir for insert to anon, authenticated with check (true);
create policy "la web registra visitantes" on visitante         for insert to anon, authenticated with check (true);
create policy "la web registra eventos"    on evento            for insert to anon, authenticated with check (true);

-- ── Resultado del OST: % de visitantes nuevos que siguen a la banda ─────────
create or replace view resultado_ost with (security_invoker = true) as
select
  count(*) filter (where v.es_nuevo)                                                       as visitantes_nuevos,
  count(*) filter (where v.es_nuevo and exists (
    select 1 from evento e where e.visitante_id = v.id_anonimo and e.tipo = 'clic_seguir')) as siguieron,
  round(100.0 * count(*) filter (where v.es_nuevo and exists (
    select 1 from evento e where e.visitante_id = v.id_anonimo and e.tipo = 'clic_seguir'))
    / nullif(count(*) filter (where v.es_nuevo), 0), 1)                                    as porcentaje
from visitante v;
