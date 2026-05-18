# Mobile First — Guía Completa 📱

## ¿Por qué Mobile First?

El mundo navega desde el celular. Por eso diseñas **primero para la pantalla más pequeña** y luego escalas hacia pantallas más grandes.

Dos razones concretas:
- El usuario es impaciente → necesita llegar a lo que busca en **máximo 3 clics**
- **Google usa tu versión móvil** para posicionarte en búsquedas (si tu móvil es lento, tu SEO sufre)

---

## Above the Fold

Es todo lo que el usuario ve **sin hacer scroll**. Si eso no lo engancha, se va.

```
┌─────────────────────┐
│  LOGO    MENÚ       │
│                     │  ← Above the fold
│  Título llamativo   │     (primera impresión)
│  Botón de acción    │
├─────────────────────┤
│                     │  ← Below the fold
│  (requiere scroll)  │     (ya no es crítico)
└─────────────────────┘
```

---

## Box Model CSS

Todo elemento HTML es una **caja con 4 capas**. Entenderlo evita errores de espaciado:

```
┌─────────────────────────┐  ← Margin (separa del exterior)
│  ┌───────────────────┐  │  ← Borde
│  │  ┌─────────────┐  │  │  ← Padding (espacio interno)
│  │  │  Contenido  │  │  │  ← Texto o imagen
│  │  └─────────────┘  │  │
│  └───────────────────┘  │
└─────────────────────────┘
```

---

## Semantica HTML5

Es el uso de etiquetas con significado propio. Mejora el SEO al ayudar a Google a entender el contenido, garantiza la accesibilidad para lectores de pantalla y hace que el código sea más limpio y profesional.

Se debe utilizar *Emmet* para escribir etiquetas de manera rápida y eficiente.

## Flexbox en Mobile First

En móvil el espacio es vertical, en desktop es horizontal. Por eso cambias la dirección con un breakpoint:

```css
/* 📱 Móvil — apilado verticalmente */
.contenedor {
  display: flex;
  flex-direction: column;
}

/* 🖥️ Desktop — lado a lado */
@media (min-width: 1024px) {
  .contenedor {
    flex-direction: row;
    align-items: center; /* evita desalineación */
  }
}
```

---

## Herramientas útiles

| Herramienta | ¿Para qué? |
|---|---|
| DevTools → Toggle device | Simular cualquier móvil sin tener el dispositivo |
| Lighthouse | Medir rendimiento, SEO y accesibilidad con puntuación |
| tinypng.com | Comprimir imágenes sin perder calidad visible |
| cloudinary.com | Servir imágenes optimizadas desde la nube |

### Ver rendimiento oculto en DevTools
`DevTools → Network → CTRL+P → "show rendering" → Disable WebP`
Así ves cuánto pesan tus imágenes en formatos no optimizados.

---

## Probar en tu celular real (sin deploy)

```bash
# 1. Encuentra tu IP local (Windows)
ipconfig | findstr IP

# 2. Levanta el servidor visible en la red
npm run dev -- --host   # Vite / Astro

# 3. Abre en tu celular
# http://TU_IP:4321  (Astro)
# http://TU_IP:5173  (Vite/React)
```

> ⚠️ Tu celular y PC deben estar en el **mismo WiFi**.

También puedes configurarlo permanentemente en Vite:

```js
// vite.config.js
export default defineConfig({
  server: {
    host: true  // escucha desde cualquier dispositivo en red
  }
})
```

---

> 💡 **Regla de oro:** Diseña para el contexto más limitado primero. Si funciona bien en móvil, en desktop solo mejora.
