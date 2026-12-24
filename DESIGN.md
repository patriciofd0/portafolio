# DESIGN.md · Portafolio Patricio Farías

Guía de estilo del sitio. El resumen de marca está en `BRIEF.md`. Cualquier cambio (hecho a mano o con IA) debe respetarla.

## Dirección
**La mesa de la maqueta.** Toda la página es una sola superficie de yeso gris. Encima van los modelos con su sombra, los planos sin su papel y las fotos. Nada más: sin líneas divisorias, tarjetas, menú fijo, etiquetas sobre los títulos, numeración ni eslóganes. Reemplaza a la "memoria de obra" con menú lateral (diciembre de 2026).

- El trabajo manda desde la primera pantalla y va grande. El texto ocupa el espacio que la imagen deja libre.
- Los títulos nombran cosas ("Piso 16", "La cenefa curva"). Los datos van antes que los adjetivos.
- Cada proyecto tiene su propia composición sobre las 12 columnas. No repetir la misma dos veces seguidas.

## La maqueta de portada
Son 16 renders del modelo IFC del piso 16, cortado cada 20 cm (de 0,20 a 3,20 m). La regla de la derecha mueve el corte; con mouse también se arrastra la maqueta, y con teclado se usan las flechas. Al entrar, el corte sube una sola vez hasta la estructura. Es el único momento animado de la página.

- Se carga primero el corte a 1,20 m; los demás se piden cuando la página ya está lista.
- Hormigón y yeso en gris, madera en puertas y pilares, vidrio verdoso, cortes en grafito y estructura CNF en azul.
- Las cuatro etapas y la cenefa curva salen de los modelos IFC, con la misma luz y la misma superficie.

## Colores
| Uso | Variable | Valor |
|---|---|---|
| Superficie | `--mesa` | `#DCDCD8` |
| Texto | `--tinta` | `#1B1D1E` |
| Texto secundario | `--gris` | `#54585A` |
| Azul de la estructura | `--azul` | `#1D5A92` |

El azul marca lo que se puede tocar y las medidas que cambiaron. El resto del color lo ponen los proyectos.

## Tipografía
- **Hedvig Letters Sans** para todo, en su único peso. La jerarquía sale del tamaño, nunca de la negrita.
- **IBM Plex Mono** solo para código.
- Títulos: `--g1` (nombre), `--g2` (secciones), `--g3` (proyectos). Cuerpo de 16,5 a 20 px según el ancho.

## Imágenes
- `img/corte/`: portada, etapas y cenefa, con transparencia. `img/mesa/`: lo que aparece en la página. `img/gal/`: láminas completas del visor.
- Los planos se recortan de su marco y viñeta, y el blanco del papel se vuelve transparente. Las fotos y renders van enteros, en su proporción.
- `.avif` en dos o tres anchos con respaldo `.webp`. La calidad visual pesa más que los kilobytes; la velocidad se cuida con carga diferida.
- Nunca publicar viñetas con RUT, nombres o direcciones de terceros.

## Forma y movimiento
- Sin radios, bordes ni sombras dibujadas por CSS: las sombras son las de los modelos.
- Los enlaces llevan una línea azul fina. Todo lo que se toca mide al menos 44 px.
- Nada aparece ni se mueve por hacer scroll, salvo las maquetas de La Gloria y Panimávida, que se abren aparte. Se respeta `prefers-reduced-motion`.

## Antes de publicar
- Revisar a 1920, 1440, 1024, 768, 390 y 320 px: sin scroll horizontal y con textos legibles.
- Revisar que los textos hablen al visitante (no notas internas).
