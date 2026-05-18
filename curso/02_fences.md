# Fences en Astro (`---`) 🚀

## La idea MÁS importante

Astro separa:

```txt id="9abpk7"
SERVIDOR 🖥️
---------
frontmatter (---)

CLIENTE 🌐
---------
HTML + navegador
```

---

# Estructura básica

```astro id="mkj0h9"
---
// Código servidor
const nombre = "Miguel"
---

<h1>{nombre}</h1>
```

---

# Qué ocurre realmente

## Arriba (`---`)

```txt id="r1hn3l"
Corre en el servidor/build
```

- ✅ fetch
- ✅ variables
- ✅ await
- ✅ lógica pesada
- ✅ secretos/API keys

---

## Abajo

```txt id="v39mp0"
Se convierte en HTML
```

Eso sí lo ve el navegador.

---

# Las llaves `{}`

Sirven para insertar datos en el HTML.

```astro id="3imv35"
---
const titulo = "Astro"
---

<h1>{titulo}</h1>
```

Resultado:

```html id="agk61n"
<h1>Astro</h1>
```

---

# BONUS — Separar lógica en archivos .ts ✨

```ts
async function getCatImage() {
  const res = await fetch("https://api.thecatapi.com/v1/images/search");
  const data = await res.json();
  return data[0].url;
}

export const setupCatFactButton = () => {
  const button = document.getElementById("cat-image-button");
  const imageEl = document.getElementById("cat-image") as HTMLImageElement;

  if (button && imageEl) {
    button.addEventListener("click", async () => {
      const fact = await getCatImage();
      imageEl.src = fact;
    });
  }
};
```

# Convenciones de nomenclatura 🚀

La idea principal:

```txt id="wz9s6j"
Consistencia > creatividad
```

---

# 📁 Convenciones generales

| Elemento         | Convención         | Ejemplo          |
| ---------------- | ------------------ | ---------------- |
| carpetas         | `kebab-case`       | `user-profile/`  |
| componentes      | `PascalCase`       | `UserCard.astro` |
| variables        | `camelCase`        | `userName`       |
| funciones        | `camelCase`        | `getUserData()`  |
| constantes       | `UPPER_SNAKE_CASE` | `API_URL`        |
| types/interfaces | `PascalCase`       | `BlogPost`       |
| archivos CSS     | `kebab-case`       | `blog-card.css`  |

---

# 📁 Carpetas → `kebab-case`

## ✅ Correcto

```bash id="jlwmrw"
user-profile/
blog-post/
admin-panel/
```

## ❌ Evita

```bash id="jlwmx9"
UserProfile/
BLOGPOST/
MiCarpeta/
```

---

# 🧩 Componentes → `PascalCase`

Muy usado en:

* Astro
* React
* Vue

---

## ✅ Correcto

```bash id="0qjlwm"
Navbar.astro
HeroSection.astro
UserCard.jsx
```

---

# 🔤 Variables y funciones → `camelCase`

---

## ✅ Variables

```ts id="4bjlwm"
const userName = "Miguel"
const isLoading = true
```

---

## ✅ Funciones

```ts id="3vjlwm"
function getUserData() {}

const fetchPosts = async () => {}
```

---

# 🔒 Constantes → `UPPER_SNAKE_CASE`

---

## ✅ Correcto

```ts id="jlwm5v"
const API_URL = "https://api.com"
const MAX_RETRIES = 3
```

---

# 🧠 Types e Interfaces → `PascalCase`

---

## ✅ Correcto

```ts id="4xjlwm"
type UserData = {}

interface BlogPost {}
```

---

# 🎨 CSS → `kebab-case`

---

## ✅ Archivos

```bash id="jlwmj0"
global.css
blog-card.css
home-page.css
```

---

# Tailwind CSS 🌀

Con Tailwind normalmente:

```txt id="zjlwm9"
Escribes menos CSS personalizado
```

Porque usas utility classes.

---

# Ejemplo Tailwind

```html id="jlwm9z"
<div class="flex items-center gap-4 p-4 rounded-xl">
  <h1 class="text-2xl font-bold">Hola</h1>
</div>
```

---

# Entonces… ¿BEM todavía sirve? 🤔

## Sí, pero en casos específicos.

BEM es útil cuando:

* escribes CSS tradicional
* tienes componentes grandes
* mezclas Tailwind + CSS custom
* trabajas en equipos grandes

---

# ¿Qué es BEM?

BEM significa:

```txt id="jlwm9x"
Block__Element--Modifier
```

---

# Estructura BEM

| Parte    | Significado          |
| -------- | -------------------- |
| Block    | componente principal |
| Element  | parte interna        |
| Modifier | variación            |

---

# Ejemplo visual

```txt id="jlwm73"
card
card__title
card__button
card--active
```

---

# Ejemplo HTML + BEM

```html id="jlwmz3"
<div class="card card--featured">
  <h2 class="card__title">Curso Astro</h2>

  <p class="card__description">
    Aprende Astro
  </p>

  <button class="card__button">
    Comprar
  </button>
</div>
```

---

# CSS BEM

```css id="5xjlwm"
.card {
  padding: 1rem;
}

.card__title {
  font-size: 2rem;
}

.card--featured {
  border: 2px solid gold;
}
```

---

# BEM + Tailwind (recomendación moderna)

Hoy muchos equipos hacen:

```txt id="jlwmr6"
Tailwind para layout/utilidades
+
BEM para componentes complejos
```

---

# Ejemplo híbrido 🚀

```html id="jlwm2m"
<div class="card flex flex-col gap-4 p-6 rounded-xl">
  <h2 class="card__title text-2xl font-bold">
    Astro
  </h2>

  <button class="card__button bg-black text-white px-4 py-2 rounded">
    Leer más
  </button>
</div>
```

---

# Ventaja de este enfoque

| Tailwind  | BEM                |
| --------- | ------------------ |
| velocidad | estructura         |
| utilities | semántica          |
| menos CSS | componentes claros |
