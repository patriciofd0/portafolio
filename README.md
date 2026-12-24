# Portafolio · José Patricio Farías Díaz

Sitio estático (un solo `index.html`, sin build). Sin librerías externas de JavaScript. Estilo en `DESIGN.md`.

## Publicar
1. Subir esta carpeta tal cual a un repositorio de GitHub.
2. En Vercel: New Project → importar el repositorio → Framework "Other", sin comando de build → Deploy.
3. Con el dominio listo, cambiar en `index.html` la etiqueta `og:image` a la URL absoluta (ej. `https://dominio/img/og-maqueta.jpg`).

## Contenido
- `img/`: imágenes en .avif con respaldo .webp; versión `-th` (720 px) para la grilla y `-sm` (960 px) en las grandes.
- `fonts/`: Archivo e IBM Plex Mono, ambas con licencia OFL.
- `js/`: maquetas de La Gloria y Panimávida; se descargan solo al abrirlas.
- `video/`: video de impresión 3D.
