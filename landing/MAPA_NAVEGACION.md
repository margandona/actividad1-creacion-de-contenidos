# 🗺️ Mapa de Navegación — Landing Page

## Estructura Jerárquica Completa

```
LANDING PAGE (index.html)
│
├─ 🔗 SKIP LINK
│  └─ Enlace a: #main-content
│
├─ 📍 HEADER
│  ├─ H1: "Actividad 1"
│  ├─ Párrafo: Subtítulo
│  └─ Navegación:
│     ├─ Botón: "Ver videotutorial" → scroll a #video-section
│     └─ Botón: "Abrir Recurso Educativo" → ../recurso-educativo-1/index.html
│
├─ 📄 MAIN (id="main-content")
│  │
│  ├─ 🎯 SECCIÓN 1: "QUÉ APRENDERÁS" (id="outcomes-section")
│  │  ├─ H2: "¿Qué aprenderás?"
│  │  └─ 4 Cards:
│  │     ├─ Card 1: Ingeniería de Prompts
│  │     ├─ Card 2: Iteración Efectiva
│  │     ├─ Card 3: Criterios de Calidad
│  │     └─ Card 4: Ética y Buen Uso
│  │
│  ├─ 🎥 SECCIÓN 2: "VIDEOTUTORIAL" (id="video-section")
│  │  ├─ H2: "Videotutorial Interactivo"
│  │  ├─ Tabs (role="tablist"):
│  │  │  ├─ Tab Button 1 (id="tab-edpuzzle")
│  │  │  │  aria-selected="true"
│  │  │  │  aria-controls="edpuzzle-panel"
│  │  │  │  → "📚 Edpuzzle"
│  │  │  └─ Tab Button 2 (id="tab-youtube")
│  │  │     aria-selected="false"
│  │  │     aria-controls="youtube-panel"
│  │  │     → "▶ YouTube + Quiz"
│  │  │
│  │  ├─ Panel 1: Edpuzzle (id="edpuzzle-panel")
│  │  │  ├─ Iframe src="EDPUZZLE_EMBED_URL"
│  │  │  └─ Nota: Preguntas integradas en video
│  │  │
│  │  └─ Panel 2: YouTube + Quiz (id="youtube-panel")
│  │     ├─ Iframe id="youtube-video" src="YOUTUBE_EMBED_URL"
│  │     ├─ Quiz Controls:
│  │     │  ├─ Botón: "🎯 Iniciar Modo Quiz" (id="quiz-start-btn")
│  │     │  └─ Timer: (id="quiz-timer") → Muestra 0:00 a 0:05
│  │     │
│  │     ├─ Overlay 1 (id="quiz-overlay-1") - A los 2 segundos
│  │     │  ├─ H3 (id="quiz-question-1"): "Pregunta 1 de 2"
│  │     │  ├─ Pregunta: "La iteración del prompt mejora..."
│  │     │  ├─ 2 Botones: [✓ Verdadero] [✗ Falso]
│  │     │  └─ Feedback (id="quiz-feedback-1")
│  │     │
│  │     └─ Overlay 2 (id="quiz-overlay-2") - A los 4 segundos
│  │        ├─ H3 (id="quiz-question-2"): "Pregunta 2 de 2"
│  │        ├─ Pregunta: "La IA reemplaza completamente..."
│  │        ├─ 2 Botones: [✓ Verdadero] [✗ Falso]
│  │        └─ Feedback (id="quiz-feedback-2")
│  │
│  ├─ ❓ SECCIÓN 3: "FAQ" (id="faq-section")
│  │  ├─ H2: "FAQ & Conceptos Clave"
│  │  ├─ Párrafo: Subtítulo
│  │  └─ Acordeón (class="accordion"):
│  │     ├─ Item 1: "¿Qué es un prompt?"
│  │     │  └─ <details>/<summary> (clase: accordion-item/trigger)
│  │     │
│  │     ├─ Item 2: "¿Qué significa iterar?" [+ código]
│  │     │  ├─ <details>/<summary>
│  │     │  └─ <pre><code> ejemplo
│  │     │
│  │     ├─ Item 3: "¿Por qué prompt vago = genérico?"
│  │     │  └─ <details>/<summary>
│  │     │
│  │     ├─ Item 4: "¿Criterios para profesional?"
│  │     │  ├─ <details>/<summary>
│  │     │  └─ <ul> lista de criterios
│  │     │
│  │     ├─ Item 5: "¿Buenas prácticas éticas?" [+ lista]
│  │     │  ├─ <details>/<summary>
│  │     │  └─ <ul> lista de prácticas
│  │     │
│  │     └─ Item 6: "¿Cómo citar en APA 7?" [+ código]
│  │        ├─ <details>/<summary>
│  │        └─ <pre><code> ejemplo de cita
│  │
│  ├─ 📚 SECCIÓN 4: "RECURSO EDUCATIVO" (id="resource-section")
│  │  ├─ H2: (dentro del card)
│  │  └─ Card grande:
│  │     ├─ H2: "Recurso Educativo Completo"
│  │     ├─ Párrafo: Descripción
│  │     └─ Botón: "Abrir Recurso Educativo →"
│  │        → ../recurso-educativo-1/index.html
│  │
│  ├─ ✅ SECCIÓN 5: "ACTIVIDAD" (id="activity-section")
│  │  ├─ H2: "Actividad del Estudiante"
│  │  ├─ Párrafo: Subtítulo
│  │  │
│  │  ├─ Checklist (class="activity-steps"):
│  │  │  ├─ Step 1: Checkbox + label
│  │  │  ├─ Step 2: Checkbox + label
│  │  │  ├─ Step 3: Checkbox + label
│  │  │  ├─ Step 4: Checkbox + label
│  │  │  └─ Step 5: Checkbox + label
│  │  │
│  │  ├─ Evidencias (class="evidence-section"):
│  │  │  ├─ H3: "Documenta tu Evidencia"
│  │  │  └─ 3 Cards:
│  │  │     ├─ Card: 📸 Imagen Final
│  │  │     ├─ Card: 💭 Reflexión
│  │  │     └─ Card: 🔗 Link Compartido
│  │  │
│  │  └─ CTA (class="activity-cta"):
│  │     └─ Botón: "✅ Completar Actividad"
│  │
│  ├─ 🔜 SECCIÓN 6: "PRÓXIMAMENTE" (id="coming-soon-section")
│  │  └─ Card con texto:
│  │     ├─ H2: "🔜 Próximamente"
│  │     └─ Párrafo: Firebase placeholder
│  │
│  └─ (End of main)
│
└─ 📍 FOOTER
   ├─ Párrafo: © 2026 Actividad 1 — IA para docentes
   │           Autoría: Marcos Argandoña
   └─ Párrafo: 📖 Recurso en Abierto | Libre para uso educativo

```

---

## 🔗 Enlaces Internos

| Desde | A | Tipo | ID/Clase |
|-------|---|------|----------|
| Header Botón 1 | #video-section | scroll smooth | onclick |
| Header Botón 2 | ../recurso-educativo-1/ | link | href |
| Card Recurso Botón | ../recurso-educativo-1/ | link | href |
| Skip Link | #main-content | anchor | a.skip-link |

---

## 🎨 Clases CSS Principales

| Clase | Elemento | Propósito |
|-------|----------|----------|
| `.container` | div | Max-width 960px, centrado |
| `.section` | section | Padding vertical, border-bottom |
| `.section--light` | section | Fondo bg |
| `.section--dark` | section | Fondo surface |
| `.cards-grid` | div | Grid responsive (1-4 col) |
| `.card` | article | Card base con hover |
| `.btn` | button/a | Botón base |
| `.btn--primary` | button/a | Azul, background |
| `.btn--secondary` | button/a | Azul, border |
| `.btn--accent` | button/a | Verde, background |
| `.tabs` | div | Contenedor de tabs |
| `.tab-button` | button | Botón tab individual |
| `.tab-panel` | div | Panel contenido tab |
| `.accordion` | div | Contenedor acordeón |
| `.accordion-item` | details | Item acordeón |
| `.accordion-trigger` | summary | Título acordeón |
| `.quiz-overlay` | div | Overlay modal quiz |
| `.quiz-modal` | div | Modal contenedor |
| `.quiz-option` | button | Botón opción V/F |
| `.step` | div | Paso checklist |
| `.step__checkbox` | input | Checkbox paso |
| `.activity-steps` | div | Contenedor pasos |
| `.evidence-section` | section | Sección evidencias |
| `.footer` | footer | Pie de página |

---

## 📱 Responsive Breakpoints

```
< 640px
├─ 1 columna (cards)
├─ Elementos apilados (flexbox column)
├─ Botones full-width o lado a lado comprimidos
└─ Tipografía scaled con clamp()

≥ 640px (tablet)
├─ 2 columnas (cards "Qué aprenderás")
├─ Navegación en fila
└─ Más espacio lateral

≥ 768px (tablet grande)
├─ Tabs centrados
└─ Quiz controls en fila

≥ 960px (desktop)
├─ 4 columnas (cards "Qué aprenderás")
├─ Max-width 960px aplicado
├─ Espaciado generoso
└─ Layout completamente expandido
```

---

## 🎯 IDs Clave para JavaScript

| ID | Tipo | Función |
|----|------|---------|
| `main-content` | id | Skip link destination |
| `video-section` | id | Scroll target |
| `tab-edpuzzle` | id | Tab button Edpuzzle |
| `tab-youtube` | id | Tab button YouTube |
| `edpuzzle-panel` | id | Panel Edpuzzle (hidden/shown) |
| `youtube-panel` | id | Panel YouTube (hidden/shown) |
| `youtube-video` | id | Iframe YouTube |
| `quiz-start-btn` | id | Botón iniciar quiz |
| `quiz-timer` | id | Elemento timer |
| `timer-display` | id | Span con tiempo (0:00) |
| `quiz-overlay-1` | id | Overlay pregunta 1 |
| `quiz-overlay-2` | id | Overlay pregunta 2 |
| `quiz-question-1` | id | Título pregunta 1 |
| `quiz-question-2` | id | Título pregunta 2 |
| `quiz-feedback-1` | id | Feedback pregunta 1 |
| `quiz-feedback-2` | id | Feedback pregunta 2 |
| `faq-section` | id | Sección FAQ |
| `outcomes-section` | id | Sección Outcomes |
| `activity-section` | id | Sección Actividad |
| `coming-soon-section` | id | Sección Próximamente |
| `resource-section` | id | Sección Recurso |
| `step-1` a `step-5` | id | Checkboxes pasos |

---

## 🎮 Variables JavaScript Principales

```javascript
quizState = {
  isRunning: false,
  currentTime: 0,
  timerInterval: null,
  answers: { 1: null, 2: null },
  correctAnswers: { 1: true, 2: false }
}

Funciones principales:
  • initTabs()
  • initAccordion()
  • initChecklist()
  • startQuiz()
  • updateTimerDisplay()
  • showQuizQuestion(num)
  • closeQuizQuestion(num)
  • answerQuiz(num, answer)
  • endQuiz()
  • smoothScroll(id)
```

---

## 🎓 Flujo de Usuario Recomendado

```
1. ENTRA en landing page
   ↓ ¿Lee "Qué aprenderás"?
   ├─ SÍ → Está contextualizado
   └─ NO → Ver en header

2. SELECCIONA plataforma video
   ├─ Edpuzzle → Responde preguntas integradas
   └─ YouTube → Inicia quiz, responde overlays

3. LEE FAQ
   └─ Expande preguntas según interés

4. COMPLETA ACTIVIDAD
   ├─ Marca pasos completados
   ├─ Recopila evidencias
   └─ Click "Completar Actividad"

5. PRÓXIMOS PASOS
   ├─ Subir evidencias (cuando esté ready Firebase)
   ├─ Recibir feedback
   └─ Descargar certificado (futuro)
```

---

## 🔍 Cómo Localizar Elementos

### Para Encontrar Sección:
1. Usa `Ctrl+F` en navegador
2. Busca el ID: `#video-section`, `#faq-section`, etc.

### Para Editar Contenido:
1. Abre `index.html`
2. Busca comentario HTML que marca sección
3. Modifica texto entre tags

### Para Cambiar Estilos:
1. Abre `css/styles.css`
2. Busca clase CSS (ej: `.card`, `.btn`)
3. Modifica propiedades

### Para Ajustar Interactividad:
1. Abre `js/main.js`
2. Busca función (ej: `startQuiz()`)
3. Modifica lógica

---

## 📊 Resumen de Elementos

| Tipo | Cantidad | Ejemplos |
|------|----------|----------|
| Secciones | 8 | Header, 6 content sections, Footer |
| Cards | 5 | 4 outcomes + 1 resource large |
| Tabs | 2 | Edpuzzle, YouTube |
| Overlays | 2 | Pregunta 1, Pregunta 2 |
| Preguntas FAQ | 6 | 4 sin código, 2 con ejemplos |
| Pasos Actividad | 5 | Numbered checklist |
| Botones | 9+ | Header (2), Cards (1+), Quiz (1), Activity (1), etc. |
| Campos Input | 5 | Checkboxes pasos |

---

## ✅ Verificación Rápida

Para asegurar que todo funciona:

```
□ Página carga sin errores (F12 console)
□ Header visible con logo y botones
□ "Qué aprenderás" muestra 4 cards
□ Tabs de video funciona (click/flechas)
□ FAQ acordeón expande/contrae
□ Checklist marca/desmarca
□ Quiz inicia y cuenta tiempo
□ Footer visible con atribuciones

Si algo no funciona → Abre consola (F12) y busca errores
```

---

**¡Mapa completado! Ahora navegas la landing con confianza.** 🗺️✨
