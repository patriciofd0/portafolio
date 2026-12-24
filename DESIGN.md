# DESIGN.md · Portafolio Patricio Farías

Guía de estilo del sitio. El resumen de marca está en `BRIEF.md`. Cualquier cambio (hecho a mano o con IA) debe respetarla.

## Dirección
**Memoria de obra, sobria.** Fondo claro y frío, texto grafito y un solo azul, tomado del acero de la maqueta del piso 16. El trabajo es lo único que llama la atención. Reemplaza a la "lámina de plano sobre papel" (hasta diciembre de 2026): sin ejes, cajetines, títulos en mayúsculas ni ventanas de software dibujadas.

- Menú lateral fijo en computador; barra superior con menú a pantalla completa desde 1100 px hacia abajo.
- Portada: la maqueta isométrica al centro y el texto en las esquinas que deja libres.
- Orden: perfil, proyectos, procesos, áreas, trayectoria, formación, contacto.
- Los procesos (secuencia, cenefa, GDL) se recorren con botones, sin fijar el scroll.
- Modo **Rayos X** (tecla X o botón en Proyectos): ficha técnica sobre cada proyecto.

## Colores
| Uso | Variable | Valor |
|---|---|---|
| Fondo | `--bg` | `#FBFCFC` |
| Base de imágenes, portada y contacto | `--plate` | `#E9ECED` |
| Texto y botones | `--ink` | `#1C2226` |
| Texto secundario | `--soft` | `#566067` |
| Línea fina / media | `--line` / `--line2` | `#D8DDDF` / `#8E989E` |
| Azul acero (acento) | `--acc` | `#2F5D7C` |

El azul solo marca estado activo, foco y diferencias de medida. Sin degradados, sombras ni otros acentos.

## Tipografía
- **Archivo** 400 / 500 / 600 para todo. Títulos en 500, sin mayúsculas sostenidas.
- **IBM Plex Mono** solo para código.
- Las fuentes se sirven desde `fonts/`, recortadas a los caracteres del español. Si aparece un carácter nuevo que no se ve bien, hay que volver a recortarlas.
- h1 `clamp(40px,5vw,72px)`, h2 `clamp(32px,3.2vw,46px)`, cuerpo 17 px, mínimo 12 px.

## Forma y espacio
- Radio 2 px. Líneas de 1 px solo para separar filas y secciones.
- Escala de 8 en `--sp-*`. Contenido de hasta 1240 px. Áreas táctiles de 44 px.
- Proyectos: 3 columnas iguales en 4:3; 2 bajo 900 px; 1 bajo 560 px.

## Movimiento
La portada aparece una vez. Lo demás solo responde a clic o puntero. Sin animaciones por scroll, salvo las maquetas de La Gloria y Panimávida, que se abren aparte. Se respeta `prefers-reduced-motion`.

## Imágenes
- `.avif` con respaldo `.webp`. Cada imagen de `img/full/` lleva versión `-th` (720 px) para la grilla; las grandes, también `-sm` (960 px). La maqueta de portada tiene además `-md` (1400 px).
- Las fotos muy apaisadas se anotan en `ZM` (en `index.html`) para que no pierdan nitidez al recortarse.
- En la grilla van levemente desaturadas y recuperan el color al pasar el puntero; en la ficha se ven a todo color.
- Nunca publicar viñetas con RUT, nombres o direcciones de terceros.

## Antes de publicar
- Revisar a 1440, 1024, 768, 390 y 320 px: sin scroll horizontal y con textos legibles.
- Revisar que los textos hablen al visitante (no notas internas).
