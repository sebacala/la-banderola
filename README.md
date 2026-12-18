# La Banderola · sitio oficial (prototipo)

Proyecto **5W—LaBanderola** del módulo *IA para UX/UI: Product Design* (Labasad), clase 07.

Usa los tokens del archivo de Figma (violeta + Space Grotesk). Implementa el flujo **JTBD-01 / US-01.02**: quien descubre la banda puede escuchar la selección «Empezá por acá» sin registrarse ni salir de la web.

| Paso | Qué hay |
| --- | --- |
| P1 · Llegar | Portada «Temas destacados» con acceso a la música en la primera pantalla |
| P2 · Encontrar | Selección de 5 temas, con carga (skeleton) y ocultamiento si está vacía |
| P3 · Escuchar | Reproductor persistente: sigue sonando al navegar; anterior/siguiente; carga y error recuperable |
| P4 · Continuar | Fin de selección: «Volver a escuchar», «Seguir en plataforma», «Conocer la banda» |

- `#/componente`: playground del componente **Canción** con sus 5 estados (Reposo, Cargando, Reproduciendo, Pausado, Error).
- `?simular=error`: fuerza el estado de error en «La ciudad despierta» para probar la recuperación.

**Diseño:** [Figma · Labasad](https://www.figma.com/design/52i0OKacZGqd0BGg9KCPBz/Labasad) · máquina de estados en `src/player/PlayerContext.tsx`.

> ⚠️ Contenido de ejemplo. La reproducción es una **demo simulada** (el tiempo corre ×10): el reproductor embebido se conecta cuando la banda confirme los enlaces oficiales (`embedUrl` en `src/data.ts`).

## Desarrollo

```bash
npm install
npm run dev
```

Publicación automática en GitHub Pages con cada push a `main` (`.github/workflows/deploy.yml`).
