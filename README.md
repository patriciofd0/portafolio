# Portafolio · José Patricio Farías Díaz

Sitio estático (un solo `index.html`, sin build). Librerías incluidas en `js/`: Lenis (scroll suave) y GSAP + ScrollTrigger (animaciones de entrada). Estilo en `DESIGN.md`.

## Publicar
1. Subir esta carpeta tal cual a un repositorio de GitHub.
2. En Vercel: New Project → importar el repositorio → Framework "Other", sin comando de build → Deploy.
3. Con el dominio listo, cambiar en `index.html` la etiqueta `og:image` a la URL absoluta (ej. `https://dominio/img/full/vivienda.webp`).

## Contenido
- `img/`: imágenes en .avif con respaldo .webp; las grandes tienen versión `-sm` (960 px).
- `video/`: video de impresión 3D.
- `js/`: Lenis y GSAP, servidos desde el mismo sitio.
