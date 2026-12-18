# La Banderola · sitio oficial (prototipo)

Proyecto **5W—LaBanderola** del módulo *IA para UX/UI: Product Design* (Labasad), clase 07.

Usa los tokens del archivo de Figma (violeta + Space Grotesk) y sigue las 15 pantallas de la página **«JTBD 01»** (JTBD-01 · descubrir quién es la banda detrás de una canción).

| Ruta | Pantalla | Historia |
| --- | --- | --- |
| `#/` | 01 Portada · 02 Video terminado | US-01.01 (S1-01-01 ★, S1-01-02, S1-01-03) |
| `#/musica` | 03 Empezá por acá | US-01.02 (S1-02-01 ★) |
| `#/musica/lo-esencial` | 04 «Lo esencial» embebida | S1-02-03 |
| `#/buscar?q=` | 05 Resultados · 06 Sin resultados | US-01.03 |
| `#/temas/:slug` | 07 Página por canción · 08 Compartir (hoja) | S1-02-02 · S1-03-03 |
| `#/banda` | 09 La banda | US-01.04 (S1-03-01) |
| «Seguir a la banda» | 10 Seguir (hoja) | US-01.05 |

- Hojas 08 y 10: diálogo modal; foco en el título, foco atrapado, Escape/Cancelar y retorno al botón que la abrió.
- Reproducción continua con mini reproductor persistente (máquina de estados en `src/player/PlayerContext.tsx`).
- `#/componente`: playground del componente **Canción** (Reposo, Cargando, Reproduciendo, Pausado, Error).
- `?simular=error`: fuerza el error en «La ciudad despierta». `?rapido`: acelera el tiempo ×10 (pruebas).

> ⚠️ Contenido de ejemplo (fotos, valores, influencias, cuentas oficiales). La reproducción es una **demo**: fragmentos de 30 s como en los embeds sin sesión, hasta tener los `embedUrl` oficiales (`src/data.ts`).

## Desarrollo

```bash
npm install
npm run dev
```

Publicación automática en GitHub Pages con cada push a `main` (`.github/workflows/deploy.yml`).
