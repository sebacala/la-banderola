-- ============================================================================
-- 5W—LaBanderola · Datos de ejemplo
-- Contenido de las pantallas «JTBD 01» de Figma (Tarea 03), con la estructura y
-- los casos de prueba del modelo de la Tarea 02 (sección 8, escenarios E1–E13).
-- ⚠️ Todo es ficticio: reemplazar por el contenido real de la banda.
-- Las rutas /portadas/… las sirve la propia web (carpeta public/).
-- ============================================================================

truncate evento, visitante, tarjeta_compartir, video_presentacion, enlace_oficial, influencia, valor,
  sugerencia, item_seleccion, seleccion, cancion, lanzamiento, integrante, banda cascade;

-- 01 · Banda
insert into banda values
('BAN-01', 'La Banderola',
 'Rock rioplatense hecho en casa: canciones de barrio para cantar fuerte y escuchar despacio.',
 'Montevideo, Uruguay', 'Rock', '/img/banda-principal.jpg',
 'Los cuatro integrantes de La Banderola en una azotea de Montevideo', 'Suena a Jaime Roos + No Te Va Gustar');

-- 02 · Integrante
insert into integrante values
('INT-01', 'BAN-01', 'Martina Suárez',  'Voz y guitarra',      null, null, 1),
('INT-02', 'BAN-01', 'Andrés Silva',    'Guitarra y teclados', null, null, 2),
('INT-03', 'BAN-01', 'Diego Pereira',   'Bajo',                null, null, 3),
('INT-04', 'BAN-01', 'Lucía Fernández', 'Batería',             null, null, 4);

-- 03 · Lanzamiento  (LAN-04 sin portada → E8: la interfaz usa un respaldo)
insert into lanzamiento values
('LAN-01', 'BAN-01', 'La orilla',            'album',  2025, '/portadas/todo-lo-que-queda.jpg',   true,  8),
('LAN-02', 'BAN-01', 'Días de viento',       'album',  2023, '/portadas/la-ciudad-despierta.jpg', false, 8),
('LAN-03', 'BAN-01', 'A cielo abierto',      'album',  2021, '/portadas/volver-a-salir.jpg',      false, 8),
('LAN-04', 'BAN-01', 'La última del verano', 'single', 2024, null,                                false, 1);

-- 04 · Canción
-- CAN-04 no tiene audio_url ni embed_url → E5 «error recuperable» (está 4.º en la selección, como en la T02).
-- CAN-10 título largo → E7 (recorte en 360 px).
insert into cancion values
('CAN-01', 'LAN-01', 'Todo lo que queda',   'todo-lo-que-queda',   222, 1, '/audio/can-01.mp3', null, '{"spotify":"https://open.spotify.com/","youtube":"https://www.youtube.com/"}'),
('CAN-02', 'LAN-01', 'Al otro lado',        'al-otro-lado',        250, 2, '/audio/can-02.mp3', null, '{"spotify":"https://open.spotify.com/","youtube":"https://www.youtube.com/"}'),
('CAN-03', 'LAN-02', 'La ciudad despierta', 'la-ciudad-despierta', 245, 3, '/audio/can-03.mp3', null, '{"spotify":"https://open.spotify.com/","youtube":"https://www.youtube.com/"}'),
('CAN-04', 'LAN-02', 'Un lugar al sur',     'un-lugar-al-sur',     231, 5, null,                null, '{"spotify":"https://open.spotify.com/","youtube":"https://www.youtube.com/"}'),
('CAN-05', 'LAN-03', 'Volver a salir',      'volver-a-salir',      198, 2, '/audio/can-05.mp3', null, '{"spotify":"https://open.spotify.com/","youtube":"https://www.youtube.com/"}'),
('CAN-06', 'LAN-01', 'Marea baja',          'marea-baja',          198, 3, '/audio/can-06.mp3', null, '{"spotify":"https://open.spotify.com/"}'),
('CAN-07', 'LAN-01', 'Rambla',              'rambla',              280, 7, '/audio/can-07.mp3', null, '{"spotify":"https://open.spotify.com/"}'),
('CAN-08', 'LAN-01', 'La orilla',           'la-orilla',           312, 8, '/audio/can-08.mp3', null, '{"spotify":"https://open.spotify.com/"}'),
('CAN-09', 'LAN-04', 'La última del verano','la-ultima-del-verano',176, 1, '/audio/can-09.mp3', null, '{"spotify":"https://open.spotify.com/","youtube":"https://www.youtube.com/"}'),
('CAN-10', 'LAN-02', 'Lo que queda del barrio cuando se apagan las luces de la feria', 'lo-que-queda-del-barrio', 263, 7, '/audio/can-10.mp3', null, '{"spotify":"https://open.spotify.com/"}');

-- 05 · Selección  (SEL-03 en borrador y sin ítems → E3: la sección se oculta)
insert into seleccion values
('SEL-01', 'BAN-01', 'Empezá por acá', 'Cinco canciones que elegimos para que nos conozcas. Dale play y dejá que sigan solas.', 'publicada', 'propia',   null, true, true),
('SEL-02', 'BAN-01', 'Lo esencial',    'Nuestra lista en Spotify con los temas que no pueden faltar.',                         'publicada', 'embebida', 'https://open.spotify.com/embed/playlist/PENDIENTE', true, false),
('SEL-03', 'BAN-01', 'Para la ruta',   'Temas para manejar con la ventana baja.',                                              'borrador',  'propia',   null, false, true);

-- 06 · Ítem de selección
insert into item_seleccion values
('SEL-01', 'CAN-01', 1), ('SEL-01', 'CAN-02', 2), ('SEL-01', 'CAN-03', 3), ('SEL-01', 'CAN-04', 4), ('SEL-01', 'CAN-05', 5),
('SEL-02', 'CAN-01', 1), ('SEL-02', 'CAN-03', 2), ('SEL-02', 'CAN-06', 3), ('SEL-02', 'CAN-08', 4), ('SEL-02', 'CAN-05', 5);

-- 07 · Sugerencia
insert into sugerencia values
('SUG-01', 'CAN-01', 'CAN-02', 'Del mismo disco',     1),
('SUG-02', 'CAN-01', 'CAN-03', 'Mismo clima',         2),
('SUG-03', 'CAN-01', 'CAN-05', 'El favorito en vivo', 3),
('SUG-04', 'CAN-04', 'CAN-03', 'Del mismo disco',     1),
('SUG-05', 'CAN-04', 'CAN-01', 'Para empezar',        2),
('SUG-06', 'CAN-08', 'CAN-07', 'Pista anterior',      1),
('SUG-07', 'CAN-08', 'CAN-01', 'Abre el disco',       2),
('SUG-08', 'CAN-08', 'CAN-06', 'Pista 3',             3);

-- 08 · Valor  (VAL-04 sin aprobar → E13: no se publica)
insert into valor values
('VAL-01', 'BAN-01', 'Tocamos cada show como si fuera el último.',             true,  1),
('VAL-02', 'BAN-01', 'Cantamos sobre el barrio porque ahí aprendimos todo.',    true,  2),
('VAL-03', 'BAN-01', 'La música se comparte: nadie llega solo a una canción.',  true,  3),
('VAL-04', 'BAN-01', 'Somos la mejor banda de la ciudad.',                      false, 4);

-- 09 · Influencia (las 2 destacadas arman «Suena a X + Y»)
insert into influencia values
('INF-01', 'BAN-01', 'Jaime Roos',            'Nos enseñó que el barrio también es una canción.',                    'https://open.spotify.com/search/Jaime%20Roos',            true,  1),
('INF-02', 'BAN-01', 'No Te Va Gustar',       'La prueba de que el rock de acá llena estadios sin dejar el murgueo.', 'https://open.spotify.com/search/No%20Te%20Va%20Gustar',   true,  2),
('INF-03', 'BAN-01', 'Eduardo Mateo',         'Por la libertad de mezclar candombe con todo lo demás.',              'https://open.spotify.com/search/Eduardo%20Mateo',         false, 3),
('INF-04', 'BAN-01', 'El Cuarteto de Nos',    'Letras que cuentan historias como si fueran charlas.',                'https://open.spotify.com/search/El%20Cuarteto%20de%20Nos', false, 4),
('INF-05', 'BAN-01', 'Luis Alberto Spinetta', 'Por animarnos a escribir distinto.',                                  'https://open.spotify.com/search/Luis%20Alberto%20Spinetta', false, 5);

-- 10 · Enlace oficial (URLs de relleno hasta confirmar las cuentas)
insert into enlace_oficial values
('ENL-01', 'BAN-01', 'spotify',   'https://open.spotify.com/',  'Seguir en Spotify',   true,  1),
('ENL-02', 'BAN-01', 'youtube',   'https://www.youtube.com/',   'Seguir en YouTube',   false, 2),
('ENL-03', 'BAN-01', 'instagram', 'https://www.instagram.com/', 'Seguir en Instagram', false, 3);

-- 11 · Video de presentación
insert into video_presentacion values
('VID-01', 'BAN-01', '/video/presentacion.mp4', 28, '/video/presentacion.es.vtt', '/img/video-poster.jpg', true);

-- 12 · Tarjeta para compartir
insert into tarjeta_compartir values
('TAR-01', 'CAN-01', '/portadas/todo-lo-que-queda.jpg', '/#/temas/todo-lo-que-queda?origen=TAR-01', 'whatsapp',          'Escuchá este tema de La Banderola, te va a gustar:'),
('TAR-02', 'CAN-02', '/portadas/todo-lo-que-queda.jpg', '/#/temas/al-otro-lado?origen=TAR-02',      'instagram_stories', 'Al otro lado — La Banderola'),
('TAR-03', 'CAN-09', '/img/banda-principal.jpg',        '/#/temas/la-ultima-del-verano?origen=TAR-03', 'otro',            'La última del verano 🌅');

-- 13 · Visitante (VIS-d4 sin eventos → E12 abandono)
insert into visitante values
('VIS-a1', true,  'bio_instagram', null,     'movil',      360,  '2026-11-20T21:05:00-03:00'),
('VIS-b2', true,  'tarjeta',       'TAR-01', 'movil',      390,  '2026-11-21T13:40:00-03:00'),
('VIS-c3', false, 'directo',       null,     'escritorio', 1440, '2026-11-02T10:15:00-03:00'),
('VIS-d4', true,  'playlist',      null,     'movil',      360,  '2026-11-22T00:30:00-03:00'),
('VIS-e5', true,  'busqueda',      null,     'movil',      412,  '2026-11-23T18:00:00-03:00');

-- 14 · Evento
insert into evento values
('EVE-001', 'VIS-a1', 'play',               'cancion', 'CAN-01', 'empeza_por_aca', '2026-11-20T21:05:20-03:00'),
('EVE-002', 'VIS-a1', 'tema_completo',      'cancion', 'CAN-01', 'empeza_por_aca', '2026-11-20T21:05:50-03:00'),
('EVE-003', 'VIS-a1', 'play',               'cancion', 'CAN-02', 'empeza_por_aca', '2026-11-20T21:05:51-03:00'),
('EVE-004', 'VIS-a1', 'tema_completo',      'cancion', 'CAN-02', 'empeza_por_aca', '2026-11-20T21:06:21-03:00'),
('EVE-005', 'VIS-a1', 'clic_seguir',        'enlace',  'ENL-01', 'empeza_por_aca', '2026-11-20T21:06:40-03:00'),
('EVE-006', 'VIS-b2', 'play',               'cancion', 'CAN-01', 'pagina_cancion', '2026-11-21T13:40:08-03:00'),
('EVE-007', 'VIS-b2', 'tema_completo',      'cancion', 'CAN-01', 'pagina_cancion', '2026-11-21T13:40:38-03:00'),
('EVE-008', 'VIS-b2', 'compartir',          'tarjeta', 'TAR-02', 'pagina_cancion', '2026-11-21T13:41:10-03:00'),
('EVE-009', 'VIS-c3', 'ver_video',          'video',   'VID-01', 'portada',        '2026-11-24T10:00:05-03:00'),
('EVE-010', 'VIS-c3', 'play',               'cancion', 'CAN-03', 'lo_esencial',    '2026-11-24T10:01:00-03:00'),
('EVE-011', 'VIS-e5', 'play',               'cancion', 'CAN-04', 'empeza_por_aca', '2026-11-23T18:00:30-03:00'),
('EVE-012', 'VIS-e5', 'error_reproduccion', 'cancion', 'CAN-04', 'empeza_por_aca', '2026-11-23T18:00:33-03:00'),
('EVE-013', 'VIS-e5', 'play',               'cancion', 'CAN-05', 'empeza_por_aca', '2026-11-23T18:00:50-03:00'),
('EVE-014', 'VIS-e5', 'tema_completo',      'cancion', 'CAN-05', 'empeza_por_aca', '2026-11-23T18:01:20-03:00'),
('EVE-015', 'VIS-e5', 'clic_seguir',        'enlace',  'ENL-03', 'empeza_por_aca', '2026-11-23T18:01:30-03:00');

-- Resultado de prueba: 4 visitantes nuevos → 2 siguieron → 50 % (no es línea base).
