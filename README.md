# curso-astro
Astro brilla en la creación de landing pages y sitios orientados al contenido. Cada tecnología tiene sus fortalezas.

## Configuración
- Crear un proyecto Astro, ponemos nombre y seleccionamos lo recomendado:
  ```bash
  npm create astro@latest
  ```
- Una vez congurado instalamos npm:
  ```bash
  npm install
  ```
- Iniciar el servidor de desarrollo:
  ```bash
  npm run dev
  ```
- Instalamos tailwindcss:
  ```bash
  npx astro add tailwind
  ```
- Build te crea una versión optimizada de tu proyecto en la carpeta `dist/`.
  ```bash
  npm run build
  ```
## Estructura del proyecto
```bash
public/ → Recursos estáticos(imágenes, estilos, etc.)
src/
 ├── pages/       → rutas/páginas
 ├── components/  → piezas reutilizables
 ├── layouts/     → plantillas
 └── assets/      → imágenes y recursos internos
astro.config.mjs → Configuración de Astro
tailwind.config.js → Configuración de Tailwind CSS
```

## Proyecto

- Se crea un proyecto Astro con Tailwind CSS que será un blog.

## Recursos
- [Documentación de Astro](https://docs.astro.build/)
- [Documentación de Tailwind CSS](https://tailwindcss.com/docs)
- Imagenes:
  - Avatares: https://www.dicebear.com/playground/
  - Fotos: https://unsplash.com/es
