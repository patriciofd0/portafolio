# DESIGN.md · Portafolio Patricio Farías

Guía de estilo del sitio. El resumen de marca está en `BRIEF.md`. Cualquier cambio (hecho a mano o con IA) debe respetarla.

## Dirección
**Lámina de plano sobre papel.** El sitio se lee como un plano de construcción: papel bond, tinta de plotter y rojo de revisión. Una sola dirección; no mezclar con estilos ajenos (neón, degradados, glassmorphism, tarjetas flotantes con sombra).

Firmas propias:
- Ejes con burbujas (A, B, C / 1, 2, 3) sobre el render de portada.
- Cajetín con los datos personales.
- Escala gráfica como indicador de pasos en las secuencias.
- Trayectoria como cuadro de revisiones.
- Modo **Rayos X** (tecla X o botón en Proyectos): ficha técnica sobre cada proyecto.

## Colores
| Uso | Variable | Valor |
|---|---|---|
| Papel (fondo) | `--bg` | `#F1EEE7` |
| Papel 2 (bandas) | `--bg2` | `#E8E4DB` |
| Tinta (texto, botones) | `--ink` | `#1A2027` |
| Texto secundario | `--soft` | `#545A61` |
| Línea fina | `--line` | `rgba(26,32,39,.16)` |
| Línea media | `--line2` | `rgba(26,32,39,.55)` |
| Rojo de revisión (acento) | `--acc` | `#A8321A` |
| Pantalla (código) | `--scr` | `#16191C` |

Reglas: el rojo se usa poco (subrayados activos, marcas, rayos X). Nada de morados ni degradados de color. Texto secundario solo sobre papel o tinta, nunca gris sobre color.

## Tipografía
- **Barlow Condensed** 600 / 300, mayúsculas: títulos y rotulación técnica (`--disp`). El contraste se hace con peso (600 + 300), no con otra familia.
- **Barlow** 400 / 500 / 600: texto (`--sans`), 17 px base, interlineado 1.6.
- **IBM Plex Mono**: solo código, medidas y números (`--mono`).
- No agregar más familias.

## Forma
- Esquinas casi rectas: radio 2–3 px. Sin botones tipo píldora.
- Bordes de 1–1,25 px en tinta, como líneas de plano. Sombras solo en ventanas de software y diálogos.
- Botón principal: fondo tinta, texto papel, alto mínimo 46 px.
- Áreas táctiles de al menos 44 px de alto.

## Espaciado
Escala de 8 (variables en `:root`): `--sp-1` 8 · `--sp-2` 16 · `--sp-3` 24 · `--sp-4` 32 · `--sp-5` 40 · `--sp-6` 48 · `--sp-8` 64 · `--sp-9` 72 · `--sp-12` 96 · `--sp-15` 120. `--sp-h` (4 px) solo para ajustes finos dentro de etiquetas.
- Todo `padding`, `margin` y `gap` usa estas variables o un `clamp()` con extremos múltiplos de 8.
- No usar valores sueltos como 13, 15 o 19 px. Excepción: líneas de 1–2 px.

## Jerarquía tipográfica
- Títulos de sección: Barlow Condensed 600, `clamp(46px, 6vw, 88px)`, con la segunda parte en 300.
- Cuerpo 17 px. Bajo el cuerpo solo tres tamaños: `--fs-md` 16 (texto secundario), `--fs-sm` 14 (etiquetas, metadatos), `--fs-xs` 12 (rótulos en mayúsculas).

## Grid
- Contenido en `.wrap` de 1280 px, 12 columnas.
- Proyectos: 12 columnas; tarjeta de 4, destacada de 8. Tableta: 6 y 12. Móvil: 1 columna.
- Áreas: 5 + 7 columnas. Perfil, formación y herramientas: 6 + 6.

## Contraste
Todo texto cumple WCAG AA (4,5:1, o 3:1 en títulos grandes). Verificado en escritorio y móvil.

## Movimiento
- Curvas: `--ease-out` `cubic-bezier(.23,1,.32,1)` y `--ease-io` `cubic-bezier(.77,0,.175,1)`.
- Scroll suave con **Lenis** (`js/lenis.min.js`). Los overlays y el diálogo llevan `data-lenis-prevent`.
- Entradas con **GSAP + ScrollTrigger**: opacidad y 18 px de desplazamiento, 0,6 s, escalonado 0,07 s, una sola vez. Se mueve con `translate` (variable `--ry`) para no chocar con los hover.
- Un momento propio por sección (el plotter dibuja la portada, secuencias por scroll). No animar todo.
- Con `prefers-reduced-motion` no se activa Lenis ni GSAP.

## Imágenes
- `.avif` con respaldo `.webp`; las grandes con versión `-sm` (960 px).
- Fotos y renders reales de los proyectos, nunca relleno.

## Antes de publicar
- Revisar en móvil (390 px y 320 px): sin scroll horizontal, textos legibles, botones de 44 px.
- Revisar que los textos hablen al visitante (no notas internas).
