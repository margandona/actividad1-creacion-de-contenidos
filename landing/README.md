# Landing Page — Actividad 1: IA para docentes

## 📋 Descripción

Landing page profesional, accesible y responsiva para la "Actividad 1 — IA para docentes". 
Incluye videotutorial interactivo (Edpuzzle + YouTube con Quiz), FAQ con acordeón accesible, 
checklist de actividad y enlace al recurso educativo completo.

---

## 🎯 Características

✅ **Responsivo Mobile-First** (360px - Desktop)  
✅ **Accesibilidad WCAG 2.1 AA**
  - Skip link al contenido
  - Focus ring visible en todos los elementos interactivos
  - Navegación por teclado (Tabs, Acordeón)
  - Roles ARIA correctos (tablist, tab, dialog)
  - Soporte para `prefers-reduced-motion`

✅ **Videotutorial Dual**
  - Opción 1: Embed Edpuzzle
  - Opción 2: Embed YouTube + Modo Quiz con temporizador

✅ **FAQ Interactivo**
  - Acordeón accesible (elemento `<details>/<summary>`)
  - 6 preguntas frecuentes
  - 2 ítems con ejemplos de código
  - Navegación por teclado

✅ **Actividad del Estudiante**
  - Checklist sin persistencia
  - Sección de evidencias (imagen, reflexión, link)
  - CTA para completar actividad

✅ **Diseño Dark Academic**
  - Paleta: azul (#3B82F6), verde (#22C55E), gris/muted
  - Tipografías: Poppins (títulos), Inter (cuerpo)
  - Espaciado generoso
  - Cards elegantes con efectos hover

---

## 📁 Estructura de Archivos

```
landing/
├── index.html          # HTML semántico con toda la estructura
├── css/
│   └── styles.css      # Estilos responsive, mobile-first
└── js/
    └── main.js         # Lógica interactiva (tabs, quiz, accordion)
```

---

## 🚀 Instrucciones de Ejecución

### Opción 1: Live Server (Recomendado en VS Code)

1. **Instala la extensión** "Live Server" en VS Code
2. **Abre la carpeta** `landing/` en VS Code
3. **Click derecho** en `index.html` → "Open with Live Server"
4. Se abrirá automáticamente en `http://localhost:5500`

### Opción 2: Servidor local con Python

```bash
# Python 3.x
cd landing/
python -m http.server 8000

# Accede a: http://localhost:8000
```

### Opción 3: Servidor local con Node.js

```bash
# Instalar http-server globalmente (una vez)
npm install -g http-server

# Ejecutar en la carpeta landing/
cd landing/
http-server

# Accede a: http://localhost:8080
```

---

## 🔧 Configuración de URLs

Antes de desplegar, **reemplaza estos placeholders**:

### En `index.html`:

1. **Edpuzzle Embed** (línea ~120):
   ```html
   src="EDPUZZLE_EMBED_URL"
   ```
   Reemplazar con la URL real del embed (ej: `https://edpuzzle.com/embed/...`)

2. **YouTube Embed** (línea ~155):
   ```html
   src="YOUTUBE_EMBED_URL"
   ```
   Reemplazar con la URL real (ej: `https://www.youtube.com/embed/VIDEO_ID`)

3. **Enlace al Recurso Educativo** (línea ~49 y ~357):
   ```html
   href="../recurso-educativo-1/index.html"
   ```
   Ajustar según tu estructura de carpetas si es necesario

---

## 🎮 Funcionalidades Interactivas

### 1. Tabs de Video
- Click en "📚 Edpuzzle" o "▶ YouTube + Quiz" para cambiar
- Navegación por teclado: **Flechas izquierda/derecha**
- **ARIA:** `tablist`, `tab`, `aria-selected`, `aria-controls`

### 2. Modo Quiz (YouTube)
- **Botón:** "🎯 Iniciar Modo Quiz"
- **Temporizador:** Muestra tiempo transcurrido (0:00 a 0:05)
- **Preguntas automáticas:**
  - **2:00** → Pregunta 1: "¿La iteración mejora el resultado?" (Verdadero)
  - **4:00** → Pregunta 2: "¿La IA reemplaza el criterio docente?" (Falso)
- **Overlays accesibles** con focus trap simple
- **Feedback inmediato** (✓ Correcto / ✗ Incorrecto)
- **Nota técnica:** El iframe de YouTube no permite control remoto del playback sin la IFrame API, por lo que las preguntas son overlays sincronizados con un temporizador interno.

### 3. Acordeón FAQ
- Click en cualquier pregunta para expandir/contraer
- Navegación por teclado: **Enter/Espacio** en el título
- Ícono que rota cuando se abre
- 6 preguntas con contenido descriptivo
- Ejemplos de código en `<pre><code>`

### 4. Checklist de Actividad
- 5 pasos con checkboxes
- Sin persistencia en localStorage (solo UI)
- Cambio de color/tachado al marcar ✓

---

## ♿ Accesibilidad (WCAG 2.1 AA)

### Implementado:

✅ **Skip Link** (`a.skip-link`)
   - Aparece al hacer focus en el primer tab
   - Salta directamente a `#main-content`

✅ **Focus Visible**
   - Outline azul (3px) en todos los elementos interactivos
   - `outline-offset: 2px` para mejor visibilidad

✅ **Semántica HTML**
   - `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`
   - `<details>` y `<summary>` para acordeón nativo
   - `role="tablist"`, `role="tab"`, `role="tabpanel"`
   - `role="dialog"`, `aria-modal="true"` en overlays

✅ **ARIA Attributes**
   - `aria-selected` (tabs)
   - `aria-controls` (relación tabs ↔ paneles)
   - `aria-labelledby` (paneles referenciados)
   - `aria-live="polite"` (temporizador)
   - `aria-hidden="true"` (ícono decorativo)

✅ **Contraste de Color**
   - Todo texto: ratio >= 4.5:1 (AA) según WCAG
   - Botones primarios: #3B82F6 sobre fondo oscuro
   - Texto: #EAF0FF sobre #0B1220

✅ **Navegación por Teclado**
   - **Tab:** muévete por elementos focusables
   - **Shift+Tab:** retrocede
   - **Enter/Espacio:** activa botones, abre acordeón
   - **Flechas L/R:** navega entre tabs

✅ **Prefers-Reduced-Motion**
   ```css
   @media (prefers-reduced-motion: reduce) {
       /* Desactiva animaciones */
   }
   ```

---

## 🎨 Guía de Estilos (CSS Variables)

```css
:root {
    --bg: #0B1220;              /* Fondo principal (muy oscuro) */
    --surface: #111A2E;         /* Fondo de cards/superficies */
    --text: #EAF0FF;            /* Texto principal (muy claro) */
    --muted: #A9B4D0;           /* Texto secundario/muted */
    --primary: #3B82F6;         /* Azul principal */
    --primary-2: #60A5FA;       /* Azul más claro (hover) */
    --accent: #22C55E;          /* Verde accent (botones CTA) */
    --warning: #F59E0B;         /* Naranja (warnings) */
    --danger: #EF4444;          /* Rojo (errores) */
    --border: rgba(234,240,255,0.12);  /* Bordes sutiles */
    --shadow: 0 10px 30px rgba(0,0,0,.35);  /* Shadow profunda */
}
```

---

## 📱 Responsive Design

| Viewport | Layout |
|----------|--------|
| **360px** | 1 columna, elementos apilados |
| **640px** | 2 columnas (cards), flex row (nav) |
| **960px+** | 4 columnas (cards), max-width 960px |

**Mobile-first approach:** Primero 360px, luego media queries para pantallas más grandes.

---

## 🔐 Seguridad y Rendimiento

- ✅ HTML5 semántico (sin iframes maliciosos)
- ✅ CSS en archivo externo (más rápido)
- ✅ JS vanilla (sin dependencias)
- ✅ Google Fonts vía `<link>` preconectado
- ✅ No hay llamadas a APIs de terceros (excepto fonts)
- ✅ Quiz y accordion sin persistencia (no guardan datos)

---

## 🐛 Troubleshooting

### "Las fuentes no cargan"
- Asegúrate de tener conexión a internet (Google Fonts se descarga)
- O descarga las fuentes localmente y actualiza `<link>` en `index.html`

### "El video no se ve"
- Verifica que `EDPUZZLE_EMBED_URL` y `YOUTUBE_EMBED_URL` sean válidas
- Usa URLs de embed, no de página (ej: `youtube.com/embed/VIDEO_ID`)

### "El quiz no funciona"
- Abre la consola (F12) y verifica que no haya errores JS
- Asegúrate de estar en la pestaña "YouTube + Quiz"
- Prueba iniciar el quiz hace clic en "🎯 Iniciar Modo Quiz"

### "Focus no se ve"
- Verifica que tu tema de VS Code no oculte outlines
- Prueba en navegadores como Chrome, Firefox o Edge

---

## 📚 Secciones Principales

1. **Header** - Título, subtítulo, CTAs
2. **Qué Aprenderás** - 4 cards con outcomes
3. **Videotutorial** - Tabs (Edpuzzle / YouTube+Quiz)
4. **FAQ** - Acordeón con 6 preguntas
5. **Recurso Educativo** - Card CTA
6. **Actividad del Estudiante** - Checklist + evidencias
7. **Próximamente** - Placeholder Firebase
8. **Footer** - Autor, año, licencia

---

## 📄 Licencia

**Recurso en Abierto** — Libre para uso educativo

**Autoría:** Marcos Argandoña  
**Año:** 2026

---

## 🤝 Contribuciones

Para mejorar esta landing page:

1. Prueba en múltiples navegadores y dispositivos
2. Verifica accesibilidad con herramientas como axe DevTools
3. Ajusta colores y espaciados según tus necesidades
4. Reemplaza placeholders de URLs
5. Considera agregar analytics (opcional)

---

## 💡 Próximos Pasos (No Implementado)

- [ ] Registro de evidencias (Firebase Firestore)
- [ ] Sistema de comentarios y retroalimentación
- [ ] Seguimiento de progreso por usuario
- [ ] Certificado descargable
- [ ] Integración con LMS (Canvas, Moodle, etc.)

---

**¿Preguntas?** Revisa los comentarios en el código o contáctate con el autor.

¡Feliz aprendizaje! 🚀
