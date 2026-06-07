# Studio Mendoza Valuadores — Landing Page

Single Page Application de alta conversión para **Studio Mendoza Valuadores** (avalúos
comerciales en Bolivia). Construida con **React 19 + TypeScript + Vite + Tailwind CSS v4**
e íconos de **Lucide React**, siguiendo una **arquitectura hexagonal** (puertos y
adaptadores).

El CTA principal de toda la página apunta al WhatsApp de la **Arq. Pilar Mendoza
(70302182)**, incluyendo un **cotizador interactivo** que arma un mensaje pre-llenado.

---

## ✨ Características

- **Diseño responsivo mobile-first** con modo **claro / oscuro** (tokens semánticos).
- **Cotizador interactivo**: tipo de propiedad + tamaño + precio especial de asesor →
  estimación referencial + CTA "Solicitar cotización por WhatsApp".
- **Accesibilidad**: navegación por teclado, `focus-visible`, `aria-*`, `aria-live`,
  `prefers-reduced-motion`, contraste AA, skip-link.
- **Sin imágenes externas**: el logo y la ilustración son SVG (cero layout shift).
- **Copy persuasivo en español** (sin placeholders).

---

## 🏛️ Arquitectura hexagonal

```
src/
├── domain/            # Lógica de negocio pura (sin framework)
│   ├── valuation/     #   PropertyType · QuoteEstimate · QuoteCalculator
│   └── shared/        #   money (formato BOB)
├── application/       # Casos de uso + puertos (interfaces)
│   ├── ports/         #   MessagingPort
│   └── useCases/      #   composeQuoteMessage · requestQuote · contactStudio
├── infrastructure/    # Adaptadores (implementan los puertos)
│   ├── messaging/     #   WhatsAppAdapter
│   ├── config/        #   businessConfig (teléfono, nombre…)
│   └── container.ts   #   composition root (cableado)
└── ui/                # Presentación (React)
    ├── theme/ · hooks/ · lib/ · content/
    └── components/    #   brand · primitives · layout · sections
```

> **Regla:** las dependencias apuntan hacia adentro. La UI y la aplicación dependen de
> abstracciones (`MessagingPort`), nunca del adaptador concreto de WhatsApp. Cambiar de
> canal (o el número) toca **un solo archivo**.

**¿Dónde cambio el número / datos de contacto?**
→ [`src/infrastructure/config/businessConfig.ts`](src/infrastructure/config/businessConfig.ts)

---

## 🚀 Cómo correrlo (local)

Requisitos: **Node 18+** (recomendado 20+) y npm.

```bash
npm install      # instala dependencias
npm run dev      # servidor de desarrollo → http://localhost:5173
```

---

## 🔍 Cómo auditarlo

```bash
npm run lint     # chequeo de tipos (tsc --noEmit), 0 errores esperados
npm run build    # type-check + build de producción → carpeta dist/
npm run preview  # sirve la build de producción localmente para probarla
```

**Auditorías recomendadas (opcionales):**

```bash
npm audit                              # vulnerabilidades de dependencias
npx @lhci/cli autorun                  # Lighthouse (perf / a11y / SEO / best-practices)
# o: abrir DevTools → Lighthouse en el navegador sobre npm run preview
```

Checklist manual rápido: probar a 375px y en escritorio, alternar modo oscuro, navegar
con `Tab`, activar "reduce motion" del SO, y verificar que el botón del cotizador abra
WhatsApp con el mensaje pre-llenado correcto.

---

## ▲ Cómo desplegarlo en Vercel

### Opción A — Desde el Dashboard (recomendada)

1. Sube el código a un repositorio (GitHub / GitLab / Bitbucket):
   ```bash
   git init
   git add .
   git commit -m "feat: landing Studio Mendoza Valuadores"
   git branch -M main
   git remote add origin <URL-DE-TU-REPO>
   git push -u origin main
   ```
2. En [vercel.com](https://vercel.com) → **Add New… → Project** → importa el repo.
3. Vercel detecta **Vite** automáticamente. Confirma:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Deploy.** Listo. ✅

> El archivo [`vercel.json`](vercel.json) ya incluye los _rewrites_ de SPA, así que las
> rutas con `#ancla` y los refrescos funcionan sin 404.

### Opción B — Desde la terminal (Vercel CLI)

```bash
npm i -g vercel        # una sola vez
vercel                 # primer deploy (preview) — sigue las preguntas
vercel --prod          # deploy a producción
```

---

## 📦 Stack

| Herramienta   | Versión | Rol                          |
| ------------- | ------- | ---------------------------- |
| React         | 19      | UI                           |
| TypeScript    | 5.7     | Tipado / puertos             |
| Vite          | 6       | Bundler / dev server         |
| Tailwind CSS  | 4       | Estilos + tokens de diseño   |
| lucide-react  | —       | Íconos SVG                   |

---

© Studio Mendoza Valuadores — _tu mejor respaldo._
