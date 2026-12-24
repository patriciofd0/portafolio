# Portafolio · José Patricio Farías Díaz

Sitio estático (un solo `index.html`, sin build). Sin librerías externas de JavaScript. Estilo en `DESIGN.md`.

## Publicar
1. Subir esta carpeta tal cual a un repositorio de GitHub.
2. En Vercel: New Project → importar el repositorio → Framework "Other", sin comando de build → Deploy.
3. Con el dominio listo, cambiar en `index.html` la etiqueta `og:image` a la URL absoluta (ej. `https://dominio/img/og-piso16.jpg`).

## Contenido
- `img/corte/`: renders del modelo IFC del piso 16 (portada, etapas y cenefa). `img/mesa/`: imágenes de la página. `img/gal/`: láminas del visor, con miniaturas en `th/`.
- `fonts/`: Hedvig Letters Sans e IBM Plex Mono, ambas con licencia OFL.
- `js/` y `css/`: maquetas de La Gloria y Panimávida; se descargan solo al abrirlas.
- `video/`: video de impresión 3D.
