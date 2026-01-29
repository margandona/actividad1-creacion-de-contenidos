# 🎓 IA para Docentes — Actividad 1: Creación de Imagen Profesional con IA

> Recurso educativo interactivo y accesible para enseñar ingeniería de prompts, iteración y generación de contenido profesional con inteligencia artificial.

[![License](https://img.shields.io/badge/License-Educational-green.svg)](LICENSE)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile%20First-blue.svg)](landing/css/styles.css)
[![Accessibility](https://img.shields.io/badge/Accessibility-WCAG%202.1%20AA-success.svg)](landing/index.html)
[![No Dependencies](https://img.shields.io/badge/Dependencies-Zero-orange.svg)](package.json)

---

## 📋 Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Mapa de Sitio](#-mapa-de-sitio)
- [Flujo de Navegación](#-flujo-de-navegación)
- [Características Principales](#-características-principales)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Stack Tecnológico](#-stack-tecnológico)
- [Guía de Instalación](#-guía-de-instalación)
- [Páginas y Funcionalidades](#-páginas-y-funcionalidades)
- [Diseño y Accesibilidad](#-diseño-y-accesibilidad)
- [Documentación Técnica](#-documentación-técnica)
- [Contribuciones](#-contribuciones)
- [Licencia](#-licencia)
- [Autor](#-autor)

---

## 🎯 Descripción General

**IA para Docentes — Actividad 1** es un recurso educativo completo diseñado para capacitar a docentes en formación sobre el uso efectivo de herramientas de inteligencia artificial para crear contenido profesional.

### Objetivo Pedagógico

Enseñar a docentes cómo:
- ✅ Estructurar prompts efectivos y precisos
- ✅ Iterar resultados mediante refinamiento estratégico
- ✅ Aplicar criterios técnicos, éticos y profesionales
- ✅ Identificar casos de uso legítimos en contextos educativos y laborales
- ✅ Crear imágenes de perfil profesionales para CV, LinkedIn y portafolios académicos

### Contexto de Uso

Este recurso está dirigido a:
- **Docentes en formación** aprendiendo sobre IA en educación
- **Facilitadores educativos** que enseñan alfabetización digital
- **Instituciones educativas** que integran IA en sus currículos
- **Estudiantes de pedagogía** desarrollando competencias digitales

---

## 🗺️ Mapa de Sitio

```
┌────────────────────────────────────────────────────────────────┐
│                      SITIO WEB COMPLETO                        │
└────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     📄 INDEX.HTML (Raíz)                        │
│                     Portal Principal                            │
│                                                                 │
│  • Título: "IA para Docentes"                                   │
│  • Subtítulo: "Portal de Actividades Educativas"               │
│  • Descripción del programa                                     │
│  • Botón CTA: "🚀 Comenzar Actividad 1"                        │
│                                                                 │
│  Navegación:                                                    │
│  └─→ [Comenzar Actividad 1] → landing/index.html               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│              📚 LANDING/INDEX.HTML                              │
│              Actividad Interactiva                              │
│                                                                 │
│  Secciones:                                                     │
│  ┌───────────────────────────────────────────────────┐          │
│  │ 1. Header & Navegación                            │          │
│  │    • Ver Videotutorial (scroll interno)           │          │
│  │    • [Abrir Recurso Educativo] → recurso-1        │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 2. ¿Qué Aprenderás? (4 cards)                     │          │
│  │    • Ingeniería de Prompts                        │          │
│  │    • Iteración Efectiva                           │          │
│  │    • Criterios de Calidad                         │          │
│  │    • Ética y Buen Uso                             │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 3. Videotutorial Interactivo (Tabs)              │          │
│  │    📚 Edpuzzle                                    │          │
│  │    • Embed iframe (590x475px)                     │          │
│  │    • Video con preguntas integradas               │          │
│  │                                                    │          │
│  │    ▶ YouTube + Quiz                               │          │
│  │    • Embed YouTube (iframe)                       │          │
│  │    • Botón "🎯 Iniciar Modo Quiz"                │          │
│  │    • Temporizador (10 segundos)                   │          │
│  │    • 2 Preguntas (overlay modal):                 │          │
│  │      - Pregunta 1 (2:00): Iteración mejora        │          │
│  │      - Pregunta 2 (4:00): IA reemplaza docente    │          │
│  │    • Retroalimentación inmediata                  │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 4. FAQ & Conceptos Clave (Accordion)              │          │
│  │    • 6 preguntas expandibles                      │          │
│  │    • Ejemplos de código                           │          │
│  │    • Navegación por teclado                       │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 5. Acceso Recurso Educativo (Card CTA)            │          │
│  │    • [Abrir Recurso Educativo →]                  │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 6. Actividad del Estudiante (Checklist)          │          │
│  │    • 5 pasos con checkboxes                       │          │
│  │    • [🚀 Abrir Recurso Educativo Completo]        │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 7. Próximamente (Placeholder)                     │          │
│  │    • Firebase integration (futuro)                │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 8. Evaluación de Satisfacción                     │          │
│  │    • Escala emoji (😞 → 😄)                       │          │
│  │    • 5 niveles con mensajes personalizados        │          │
│  │    • Guardado en localStorage                     │          │
│  └───────────────────────────────────────────────────┘          │
│                                                                 │
│  Navegación:                                                    │
│  ├─→ [Abrir Recurso Educativo] (3 veces)                       │
│  └─→ recurso-educativo-1/index.html                            │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│         📖 RECURSO-EDUCATIVO-1/INDEX.HTML                       │
│         Contenido Teórico Detallado                             │
│                                                                 │
│  Secciones:                                                     │
│  ┌───────────────────────────────────────────────────┐          │
│  │ 1. Header                                         │          │
│  │    • Badge: "Actividad 1"                         │          │
│  │    • Título principal                             │          │
│  │    • Subtítulo curso                              │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 2. Objetivo de Aprendizaje                        │          │
│  │    • Descripción pedagógica                       │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 3. Actividad Principal                            │          │
│  │    • Instrucciones detalladas                     │          │
│  │    • Alertas y consideraciones                    │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 4. Vista Previa: CV Profesional                   │          │
│  │    • Input: Nombre del estudiante                 │          │
│  │    • Upload: Imagen profesional                   │          │
│  │    • Preview en tiempo real en CV                 │          │
│  │    • Validación (tipos, tamaño)                   │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 5. Herramientas de IA Recomendadas                │          │
│  │    • 6 herramientas con descripciones             │          │
│  │    • Links externos                               │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 6. Paso a Paso (8 etapas)                         │          │
│  │    • Guía detallada con ejemplos                  │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 7. Checklist de Verificación                      │          │
│  │    • 8 items de autoevaluación                    │          │
│  │    • Contador de progreso                         │          │
│  │    • Sin persistencia (solo UI)                   │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 8. Documenta tu Experiencia                       │          │
│  │    • Textarea: Reflexión (1-300 caracteres)       │          │
│  │    • Input: Link opcional                         │          │
│  │    • Contador de caracteres en tiempo real        │          │
│  │    • Validación                                   │          │
│  │    • Guardado en localStorage                     │          │
│  │    • Mensaje de éxito                             │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 9. Consideraciones Éticas                         │          │
│  │    • Autenticidad                                 │          │
│  │    • Transparencia                                │          │
│  │    • Verificación                                 │          │
│  │    • Citación correcta (APA/ISO)                  │          │
│  ├───────────────────────────────────────────────────┤          │
│  │ 10. Navegación                                    │          │
│  │     • [🎯 Ir a Actividad Interactiva]             │          │
│  └───────────────────────────────────────────────────┘          │
│                                                                 │
│  Navegación:                                                    │
│  └─→ [Ir a Actividad Interactiva] → landing/index.html         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Navegación

### 1️⃣ Punto de Entrada: Portal Principal

```
Usuario llega a: index.html
     │
     ├─ Ve título: "IA para Docentes"
     ├─ Lee descripción del programa
     └─ Click: [🚀 Comenzar Actividad 1]
           │
           ▼
     landing/index.html
```

### 2️⃣ Actividad Interactiva (Landing)

```
landing/index.html
     │
     ├─ Navegación superior:
     │   ├─ [Ver videotutorial] → Scroll a sección #video-section
     │   └─ [Abrir Recurso Educativo] → recurso-educativo-1/index.html
     │
     ├─ Sección: ¿Qué Aprenderás?
     │   └─ 4 cards informativos (lectura)
     │
     ├─ Sección: Videotutorial
     │   ├─ Tab 1: Edpuzzle
     │   │   └─ Ver video con preguntas integradas
     │   └─ Tab 2: YouTube + Quiz
     │       ├─ [Iniciar Modo Quiz]
     │       ├─ Ver video (4:31 min)
     │       ├─ Responder Pregunta 1 (2:00)
     │       ├─ Responder Pregunta 2 (4:00)
     │       └─ Recibir retroalimentación
     │
     ├─ Sección: FAQ
     │   └─ Expandir/contraer 6 preguntas
     │
     ├─ Sección: Acceso Recurso
     │   └─ [Abrir Recurso Educativo →] → recurso-educativo-1/index.html
     │
     ├─ Sección: Actividad del Estudiante
     │   ├─ Marcar checklist (5 pasos)
     │   └─ [🚀 Abrir Recurso Educativo Completo] → recurso-educativo-1/
     │
     └─ Sección: Satisfacción
         └─ Seleccionar emoji (😞 a 😄)
```

### 3️⃣ Recurso Educativo Detallado

```
recurso-educativo-1/index.html
     │
     ├─ Leer: Objetivo de Aprendizaje
     ├─ Leer: Actividad Principal
     │
     ├─ Interacción: Vista Previa CV
     │   ├─ Ingresar nombre → Actualiza CV en tiempo real
     │   └─ Subir imagen → Preview en CV
     │
     ├─ Consultar: Herramientas de IA (6 opciones)
     │
     ├─ Seguir: Paso a Paso (8 etapas)
     │
     ├─ Completar: Checklist de Verificación (8 items)
     │   └─ Ver progreso (X/8 completado)
     │
     ├─ Documentar: Experiencia
     │   ├─ Escribir reflexión (1-300 chars)
     │   ├─ Agregar link opcional
     │   └─ [Guardar Experiencia] → localStorage
     │
     ├─ Leer: Consideraciones Éticas
     │
     └─ Navegación:
         └─ [🎯 Ir a Actividad Interactiva] → landing/index.html
```

### Diagrama de Navegación Circular

```
     ┌───────────────┐
     │  index.html   │ (Portal)
     └───────┬───────┘
             │ [Comenzar]
             ▼
     ┌────────────────┐
     │ landing/       │◄──┐
     │ index.html     │   │ [Ir a Actividad]
     └───────┬────────┘   │
             │ [Abrir     │
             │  Recurso]  │
             ▼            │
     ┌────────────────────┴─┐
     │ recurso-educativo-1/ │
     │ index.html           │
     └──────────────────────┘
```

### Puntos de Conversión (CTAs)

| Página | Botón CTA | Destino | Frecuencia |
|--------|-----------|---------|------------|
| **index.html** | "🚀 Comenzar Actividad 1" | landing/ | 1x |
| **landing/** | "Abrir Recurso Educativo" (header) | recurso-1/ | 1x |
| **landing/** | "Abrir Recurso Educativo →" (card) | recurso-1/ | 1x |
| **landing/** | "🚀 Abrir Recurso Educativo Completo" | recurso-1/ | 1x |
| **recurso-1/** | "🎯 Ir a Actividad Interactiva" | landing/ | 1x |

**Total de CTAs de navegación**: 5 (3 en landing → recurso, 1 en recurso → landing)

---

## ✨ Características Principales

### 🎨 Diseño y UX

- ✅ **Responsive Mobile-First** (360px → 2560px)
- ✅ **Dark Academic Theme** (profesional y elegante)
- ✅ **Animaciones suaves** con `prefers-reduced-motion`
- ✅ **Tipografía profesional** (Google Fonts: Poppins + Inter)
- ✅ **Botones CTA destacados** con efecto pulse y glow

### ♿ Accesibilidad (WCAG 2.1 AA)

- ✅ **Skip links** al contenido principal
- ✅ **Focus visible** (outline azul 3px)
- ✅ **Navegación por teclado** completa
- ✅ **ARIA labels** y roles correctos
- ✅ **Contraste >= 4.5:1** en todos los textos
- ✅ **HTML semántico** (`<header>`, `<main>`, `<section>`, `<article>`)
- ✅ **Acordeón nativo** (`<details>/<summary>`)

### 🎬 Contenido Interactivo

#### Videos
- **Edpuzzle**: Video interactivo embebido (590x475px)
- **YouTube**: Video embebido con quiz sincronizado

#### Quiz Interactivo
- **Duración**: 10 segundos (o hasta responder)
- **Preguntas**: 2 preguntas V/F con timing automático
- **Retroalimentación**: Inmediata (✓ Correcto / ✗ Incorrecto)
- **Modalidad**: Overlay modal accesible
- **Botón cierre**: Visible después de responder

#### Checklist Interactiva
- **8 items** de autoevaluación
- **Contador de progreso** visual
- **Estados**: No marcado → Marcado (tachado + color)
- **Sin persistencia** (reinicia al recargar)

#### Formularios con Validación
- **Nombre**: Input text con actualización en tiempo real
- **Imagen**: Upload con preview instantáneo (< 5MB, JPG/PNG/WebP)
- **Reflexión**: Textarea con contador de caracteres (1-300)
- **Link**: Input URL opcional
- **Almacenamiento**: localStorage (no requiere servidor)

#### Evaluación de Satisfacción
- **Escala**: 5 emojis (😞 😐 🙂 😊 😄)
- **Mensajes personalizados** por nivel
- **Guardado**: localStorage
- **Feedback visual**: Mensaje de agradecimiento

### 🔐 Seguridad y Privacidad

- ✅ **Sin backend**: Todo funciona localmente
- ✅ **Sin cookies de rastreo**
- ✅ **localStorage**: Datos guardados solo en navegador del usuario
- ✅ **Validación frontend**: Tipos de archivo, tamaños, caracteres
- ✅ **Sin llamadas a APIs externas** (excepto Google Fonts)

---

## 📂 Estructura del Proyecto

```
actividad1/
├── 📄 index.html                        # Portal principal (home)
│
├── 📁 landing/                          # Actividad interactiva
│   ├── index.html                       # Página principal con quiz
│   ├── css/
│   │   └── styles.css                   # Estilos responsivos (1107 líneas)
│   ├── js/
│   │   └── main.js                      # Lógica interactiva (448 líneas)
│   └── 📄 Documentación/
│       ├── README.md                    # Guía técnica landing
│       ├── AYUDA_RAPIDA.txt
│       ├── ENTREGA_RESUMEN.txt
│       ├── INDEX.txt
│       ├── INDICE_ARCHIVOS.txt
│       ├── MAPA_NAVEGACION.md
│       ├── QUICKSTART.txt
│       ├── RESUMEN_EJECUTIVO.txt
│       ├── START_HERE.txt
│       ├── VERIFICACION_FINAL.txt
│       └── VISUAL_GUIDE.md
│
├── 📁 recurso-educativo-1/              # Recurso educativo detallado
│   ├── index.html                       # Contenido teórico + formularios
│   ├── css/
│   │   └── styles.css                   # Estilos educativos (1300+ líneas)
│   ├── js/
│   │   └── main.js                      # Vista previa + checklist (413 líneas)
│   ├── assets/
│   │   └── README.md                    # Placeholder de assets
│   └── 📄 README.md                     # Documentación del recurso
│
├── 📄 .gitignore                        # Archivos ignorados por Git
├── 📄 README.md                         # ⬅️ Este archivo (documentación principal)
│
└── 📄 Documentación General/
    ├── COMPLETADO.md                    # Resumen técnico completo
    ├── GITHUB_PAGES.md                  # Guía de despliegue en GitHub Pages
    ├── INDICE.md                        # Índice general del proyecto
    ├── PRUEBA_RAPIDA.md                 # Guía de prueba local
    ├── RESUMEN.txt                      # Resumen ejecutivo
    └── SUBIR_A_GITHUB.md                # Instrucciones de subida a Git
```

### Archivos Clave por Página

#### 🏠 Portal Principal (`index.html`)
- **Líneas**: ~225
- **CSS**: Inline en `<style>`
- **JS**: Sin JavaScript (solo HTML/CSS)
- **Función**: Página de bienvenida con CTA principal

#### 📚 Landing Interactivo (`landing/`)
- **HTML**: `index.html` (~460 líneas)
- **CSS**: `css/styles.css` (~1107 líneas)
- **JS**: `js/main.js` (~448 líneas)
- **Funciones**: Tabs, quiz, accordion, checklist, satisfacción

#### 📖 Recurso Educativo (`recurso-educativo-1/`)
- **HTML**: `index.html` (~576 líneas)
- **CSS**: `css/styles.css` (~1300+ líneas)
- **JS**: `js/main.js` (~413 líneas)
- **Funciones**: Preview CV, checklist, formulario evidencia

---

## 💻 Stack Tecnológico

### Frontend

| Categoría | Tecnología | Versión | Uso |
|-----------|-----------|---------|-----|
| **HTML** | HTML5 Semántico | - | Estructura completa |
| **CSS** | CSS3 Vanilla | - | Estilos responsivos |
| **JavaScript** | ES6+ Vanilla | - | Interactividad |
| **Tipografía** | Google Fonts | - | Poppins, Inter |

### Características CSS Utilizadas

- ✅ **CSS Variables** (`:root`) para tema consistente
- ✅ **Flexbox** para layouts flexibles
- ✅ **CSS Grid** para grids de cards
- ✅ **Media Queries** para responsive design
- ✅ **Animations & Transitions** para feedback visual
- ✅ **Custom Properties** para colores/spacing
- ✅ **Aspect Ratio** para videos responsivos

### Características JavaScript Utilizadas

- ✅ **Event Listeners** (click, input, change, keydown)
- ✅ **DOM Manipulation** (querySelector, classList, setAttribute)
- ✅ **LocalStorage API** para persistencia local
- ✅ **FileReader API** para preview de imágenes
- ✅ **Timers** (setInterval, clearInterval) para quiz
- ✅ **ARIA Management** (aria-selected, aria-controls)
- ✅ **Form Validation** personalizada

### Dependencias Externas

| Recurso | URL | Propósito |
|---------|-----|-----------|
| **Google Fonts** | fonts.googleapis.com | Tipografías (Poppins, Inter) |
| **Edpuzzle Embed** | edpuzzle.com/embed | Video interactivo |
| **YouTube Embed** | youtube.com/embed | Video tutorial |

**Total de dependencias externas**: 3 (solo contenido/fonts, no frameworks)

### Compatibilidad

| Navegador | Versión Mínima | Soporte |
|-----------|----------------|---------|
| **Chrome** | 90+ | ✅ Completo |
| **Firefox** | 88+ | ✅ Completo |
| **Safari** | 14+ | ✅ Completo |
| **Edge** | 90+ | ✅ Completo |
| **Opera** | 76+ | ✅ Completo |

**Mobile**: iOS Safari 14+, Chrome Android 90+

---

## 🚀 Guía de Instalación

### Opción 1: Clonar desde GitHub

```bash
# Clonar el repositorio
git clone https://github.com/margandona/actividad1-creacion-de-contenidos.git

# Navegar a la carpeta
cd actividad1-creacion-de-contenidos

# Abrir en navegador (Windows)
start index.html

# O (macOS)
open index.html

# O (Linux)
xdg-open index.html
```

### Opción 2: Servidor Local (Recomendado)

#### Con Python

```bash
# Python 3.x
cd actividad1-creacion-de-contenidos
python -m http.server 8000

# Acceder a: http://localhost:8000
```

#### Con Node.js

```bash
# Instalar http-server (una vez)
npm install -g http-server

# Ejecutar servidor
cd actividad1-creacion-de-contenidos
http-server

# Acceder a: http://localhost:8080
```

#### Con VS Code (Live Server)

1. Instalar extensión **Live Server**
2. Click derecho en `index.html`
3. Seleccionar "Open with Live Server"
4. Se abrirá en `http://localhost:5500`

### Opción 3: GitHub Pages (Despliegue Público)

```bash
# 1. Habilitar GitHub Pages
# Settings → Pages → Source: main branch → / (root)

# 2. Acceder a:
https://margandona.github.io/actividad1-creacion-de-contenidos/
```

Ver [GITHUB_PAGES.md](GITHUB_PAGES.md) para instrucciones detalladas.

---

## 📄 Páginas y Funcionalidades

### 1. Portal Principal (`index.html`)

**Función**: Página de bienvenida y punto de entrada al recurso educativo.

**Contenido**:
- Título principal: "IA para Docentes"
- Descripción del programa
- Botón CTA: "🚀 Comenzar Actividad 1"

**Navegación**:
- `[Comenzar Actividad 1]` → `landing/index.html`

**Características**:
- ✅ Diseño centrado vertical
- ✅ Responsive
- ✅ Skip link accesible
- ✅ Sin JavaScript (HTML/CSS puro)

---

### 2. Landing Interactivo (`landing/index.html`)

**Función**: Actividad principal con videos, quiz y evaluación de aprendizaje.

#### Secciones Detalladas

##### A. Header & Navegación
- **Título**: "Actividad 1"
- **Subtítulo**: "IA para docentes: Ingeniería de prompts y generación de contenido"
- **Botones**:
  - `[Ver videotutorial]` (scroll interno)
  - `[Abrir Recurso Educativo]` (navegación externa)

##### B. ¿Qué Aprenderás? (Grid de 4 Cards)
1. **Ingeniería de Prompts**: Diseña instrucciones claras
2. **Iteración Efectiva**: Mejora progresiva
3. **Criterios de Calidad**: Estándares profesionales
4. **Ética y Buen Uso**: Buenas prácticas

##### C. Videotutorial Interactivo (Sistema de Tabs)

**Tab 1: Edpuzzle**
- Iframe embebido (590x475px)
- Aspect ratio fijo: 590/475
- Centrado con flexbox
- Video con preguntas integradas en Edpuzzle

**Tab 2: YouTube + Quiz**
- Video YouTube embebido (16:9)
- Botón: "🎯 Iniciar Modo Quiz"
- **Sistema de Quiz**:
  - Temporizador: Cuenta de 0:00 a 0:10
  - **Pregunta 1** (aparece a 2:00):
    - Texto: "¿Iterar el prompt ayuda a mejorar el resultado?"
    - Opciones: Verdadero / Falso
    - Respuesta correcta: Verdadero
  - **Pregunta 2** (aparece a 4:00):
    - Texto: "¿La IA puede reemplazar completamente el criterio profesional del docente?"
    - Opciones: Verdadero / Falso
    - Respuesta correcta: Falso
  - **Retroalimentación**:
    - ✓ Correcto: Mensaje de confirmación
    - ✗ Incorrecto: Mensaje de corrección
  - **Botón**: "✓ Cerrar" (después de responder)
  - **Overlay**: Modal con focus trap
  - **Navegación por teclado**: Escape para cerrar

##### D. FAQ & Conceptos Clave (Accordion)

**6 Preguntas Expandibles**:
1. ¿Qué es un prompt?
2. ¿Qué significa iterar un prompt? (con ejemplo de código)
3. ¿Por qué un prompt vago produce resultados genéricos?
4. ¿Qué criterios hacen que algo sea "profesional"?
5. ¿Qué importancia tiene la autenticidad?
6. ¿Cómo cito correctamente contenido generado por IA? (ejemplo APA)

**Características**:
- Elemento nativo `<details>/<summary>`
- Icono ▼ rotante
- Navegación por teclado (Enter/Espacio)
- Ejemplos de código en `<pre><code>`

##### E. Acceso Recurso Educativo (Card CTA Grande)
- Card destacado con border y shadow
- Botón: "Abrir Recurso Educativo →"
- Clase `.btn--cta` con animación pulse

##### F. Actividad del Estudiante (Checklist)

**5 Pasos**:
1. Ver el videotutorial (Edpuzzle o YouTube)
2. Revisar el recurso educativo completo
3. Generar imagen profesional con IA
4. Verificar criterios técnicos y éticos
5. Captura de pantalla de resultados y reflexión

**Características**:
- Checkboxes interactivas
- Sin persistencia (se resetea al recargar)
- Cambio visual al marcar (tachado + color verde)
- CTA adicional: "🚀 Abrir Recurso Educativo Completo"

##### G. Próximamente (Placeholder)
- Card con fondo distintivo
- Icono: 🚀
- Texto: "En desarrollo: Registro de evidencias con Firebase"

##### H. Evaluación de Satisfacción

**Escala de 5 Emojis**:
- 😞 Muy insatisfecho
- 😐 Insatisfecho
- 🙂 Neutral
- 😊 Satisfecho
- 😄 Muy satisfecho

**Funcionalidad**:
- Click en emoji → Guarda selección en localStorage
- Muestra mensaje personalizado por nivel
- Botón hover con escala
- Mensaje de agradecimiento temporal

##### I. Footer
- Autor: Marcos Argandoña
- Año: 2026
- Licencia: Recurso en Abierto (CC BY-SA 4.0)

#### Funciones JavaScript (`landing/js/main.js`)

| Función | Propósito | Líneas |
|---------|-----------|--------|
| `initTabs()` | Manejo de tabs (Edpuzzle/YouTube) | ~70 |
| `startQuiz()` | Inicia modo quiz con temporizador | ~40 |
| `answerQuiz(id, answer)` | Procesa respuesta y muestra feedback | ~50 |
| `endQuiz()` | Finaliza quiz y limpia estado | ~20 |
| `closeQuizQuestion(id)` | Cierra modal de pregunta | ~15 |
| `initAccordion()` | Funcionalidad accordion (opcional) | ~20 |
| `initChecklist()` | Manejo de checkboxes | ~30 |
| `initSatisfaction()` | Evaluación emoji con localStorage | ~80 |
| **Total** | | **~448** |

---

### 3. Recurso Educativo (`recurso-educativo-1/index.html`)

**Función**: Contenido teórico detallado con herramientas prácticas.

#### Secciones Detalladas

##### A. Header
- Badge: "Actividad 1"
- Título: "Creación de Imagen Profesional con IA"
- Subtítulo: "Curso: Inteligencia Artificial para Docentes en Formación"

##### B. Objetivo de Aprendizaje (Card)
Utilizar herramientas de IA para crear o mejorar una imagen de perfil profesional, mediante la correcta estructuración de prompts y la iteración de resultados...

##### C. Actividad Principal (Card)
- Descripción de la tarea
- Alert: "Importante: Debes usar una fotografía tuya propia"

##### D. Vista Previa: Tu CV Profesional

**Funcionalidad**:
- **Input 1**: Nombre completo
  - Actualiza CV en tiempo real
  - Placeholder: "Tu Nombre Completo"
- **Input 2**: Subir imagen
  - Botón: "Subir Imagen Profesional"
  - Tipos aceptados: JPG, PNG, WebP
  - Tamaño máximo: 5MB
  - Preview instantáneo en CV
  - Validación de tipo y tamaño

**Componente CV**:
- Imagen de perfil (circular)
- Nombre dinámico
- Título: "Docente en Formación | Especialista en IA Educativa"
- Contacto simulado
- Secciones: Perfil, Experiencia, Educación, Habilidades

##### E. Herramientas de IA Recomendadas (6 Cards)

1. **ChatGPT** (OpenAI)
2. **Microsoft Designer** (IA generativa)
3. **Midjourney** (Discord)
4. **Leonardo.ai**
5. **Canva Magic Edit**
6. **Remove.bg** (remoción de fondos)

**Cada card incluye**:
- Título
- Descripción de uso
- Link externo (icono ↗)

##### F. Paso a Paso (8 Etapas Numeradas)

1. Selecciona tu foto base
2. Ingresa a la herramienta de IA
3. Redacta tu prompt inicial
4. Genera el primer resultado
5. Evalúa críticamente el resultado
6. Itera mejorando el prompt
7. Genera la versión final
8. Descarga y aplica

Cada paso incluye:
- Descripción detallada
- Ejemplos concretos
- Tips y advertencias

##### G. Checklist de Verificación (8 Items Interactivos)

1. ✓ Fondo profesional (neutro)
2. ✓ Iluminación adecuada
3. ✓ Encuadre centrado
4. ✓ Vestimenta apropiada
5. ✓ Expresión profesional
6. ✓ Resolución alta (≥300 DPI)
7. ✓ Autenticidad (reconocible como tú)
8. ✓ Sin elementos inapropiados

**Funcionalidad**:
- Checkboxes interactivas
- Contador de progreso: "X de 8 completados"
- Sin persistencia (reinicia al recargar)
- Clase `.checklist-item--checked` al marcar

##### H. Documenta tu Experiencia (Formulario)

**Campos**:
1. **Reflexión** (Textarea obligatoria)
   - Placeholder: "Describe brevemente tu experiencia..."
   - Mínimo: 1 carácter
   - Máximo: 300 caracteres
   - Contador en tiempo real: "X / 300"
   - Validación de longitud

2. **Link** (Input opcional)
   - Placeholder: "https://ejemplo.com/mi-imagen"
   - Tipo: URL
   - No obligatorio

**Botón**: "💾 Guardar Experiencia"

**Funcionalidad**:
- Validación antes de guardar
- Guardado en localStorage con timestamp
- Mensaje de éxito (verde, animado)
- Persistencia entre sesiones

##### I. Consideraciones Éticas (Card Destacada)

**4 Principios**:
1. **Autenticidad**: Mantén tu identidad reconocible
2. **Transparencia**: Menciona el uso de IA si es relevante
3. **Verificación**: Asegura que la imagen sea tu mejor versión real
4. **Citación**: Documenta las herramientas usadas

**Ejemplo de citación APA**:
```
OpenAI. (2024). ChatGPT (4.0) [Large language model]. 
  https://chat.openai.com/
```

##### J. Navegación de Retorno
- Botón: "🎯 Ir a Actividad Interactiva"
- Ubicación: Antes del footer
- Destino: `landing/index.html`

#### Funciones JavaScript (`recurso-educativo-1/js/main.js`)

| Función | Propósito | Líneas |
|---------|-----------|--------|
| `handleNameChange(event)` | Actualiza nombre en CV | ~10 |
| `handleImageUpload(event)` | Preview de imagen con validación | ~60 |
| `showNotification(msg, type)` | Muestra notificaciones | ~25 |
| `initChecklist()` | Manejo de checklist con contador | ~50 |
| `initEvidenceForm()` | Formulario evidencia + localStorage | ~120 |
| `validateEvidenceForm()` | Validación de campos | ~30 |
| `saveToLocalStorage(data)` | Guarda datos localmente | ~20 |
| `loadFromLocalStorage()` | Carga datos guardados | ~20 |
| **Total** | | **~413** |

---

## 🎨 Diseño y Accesibilidad

### Paleta de Colores (CSS Variables)

```css
:root {
    /* Fondo */
    --bg: #0B1220;              /* Fondo principal (muy oscuro) */
    --surface: #111A2E;         /* Superficies elevadas (cards) */
    
    /* Texto */
    --text: #EAF0FF;            /* Texto principal (muy claro) */
    --muted: #A9B4D0;           /* Texto secundario/desenfatizado */
    
    /* Primarios */
    --primary: #3B82F6;         /* Azul principal (botones, links) */
    --primary-2: #60A5FA;       /* Azul claro (hover) */
    
    /* Acciones */
    --accent: #22C55E;          /* Verde (CTAs, éxito) */
    --warning: #F59E0B;         /* Naranja (advertencias) */
    --danger: #EF4444;          /* Rojo (errores) */
    
    /* Utilidades */
    --border: rgba(234,240,255,0.12);  /* Bordes sutiles */
    --shadow: 0 10px 30px rgba(0,0,0,0.35); /* Sombras */
}
```

### Tipografía

| Uso | Fuente | Pesos | Variables CSS |
|-----|--------|-------|---------------|
| **Títulos** | Poppins | 600, 700 | `--font-display` |
| **Cuerpo** | Inter | 400, 500, 600 | `--font-body` |

**Tamaños Responsivos** (con `clamp()`):
- H1: `clamp(1.75rem, 5vw, 2.5rem)` (28px - 40px)
- H2: `clamp(1.5rem, 4vw, 2rem)` (24px - 32px)
- H3: `clamp(1.25rem, 3vw, 1.5rem)` (20px - 24px)
- Body: `1rem` (16px base)

### Espaciado (Variables)

```css
--spacing-xs: 0.5rem;   /* 8px */
--spacing-sm: 1rem;     /* 16px */
--spacing-md: 1.5rem;   /* 24px */
--spacing-lg: 2rem;     /* 32px */
--spacing-xl: 3rem;     /* 48px */
--spacing-2xl: 4rem;    /* 64px */
```

### Border Radius

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
```

### Breakpoints Responsive

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| **Mobile** | 360px - 639px | 1 columna, stack vertical |
| **Tablet** | 640px - 959px | 2 columnas (cards), flex row (nav) |
| **Desktop** | 960px+ | 4 columnas (cards), max-width 960px |

**Approach**: Mobile-first (base styles para mobile, media queries para desktop)

### Accesibilidad (WCAG 2.1 AA Compliance)

#### ✅ Contraste de Color

| Elemento | Fondo | Texto | Ratio | Estándar |
|----------|-------|-------|-------|----------|
| Texto normal | #0B1220 | #EAF0FF | 13.8:1 | AAA (>=4.5) |
| Texto muted | #0B1220 | #A9B4D0 | 7.2:1 | AAA |
| Botón primario | #3B82F6 | #FFFFFF | 4.7:1 | AA (>=4.5) |
| Botón accent | #22C55E | #0B1220 | 5.1:1 | AA |

#### ✅ Navegación por Teclado

| Elemento | Tecla | Acción |
|----------|-------|--------|
| **Links/Botones** | Tab | Focus siguiente |
| | Shift+Tab | Focus anterior |
| | Enter/Space | Activar |
| **Tabs** | Arrow Left | Tab anterior |
| | Arrow Right | Tab siguiente |
| **Accordion** | Enter/Space | Expandir/contraer |
| **Modal** | Escape | Cerrar |

#### ✅ ARIA Labels Implementados

```html
<!-- Skip Link -->
<a href="#main-content" class="skip-link">Saltar al contenido principal</a>

<!-- Tabs -->
<div role="tablist" aria-label="Selecciona la plataforma del videotutorial">
  <button role="tab" aria-selected="true" aria-controls="edpuzzle-panel">
    📚 Edpuzzle
  </button>
</div>

<!-- Tab Panels -->
<div id="edpuzzle-panel" role="tabpanel" aria-labelledby="tab-edpuzzle">
  <!-- Contenido -->
</div>

<!-- Modal Quiz -->
<div class="quiz-overlay" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
  <h3 id="quiz-title">Pregunta 1</h3>
</div>

<!-- Temporizador -->
<div class="quiz-timer" aria-live="polite">
  Tiempo: <span id="timer-display">0:00</span>
</div>
```

#### ✅ Focus Visible

```css
button:focus-visible,
a:focus-visible,
input:focus-visible,
summary:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
}
```

#### ✅ Prefers-Reduced-Motion

```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
```

---

## 📊 Documentación Técnica

### Estadísticas del Proyecto

| Métrica | Valor |
|---------|-------|
| **Líneas de Código (Total)** | ~3,100 |
| • HTML | ~1,260 |
| • CSS | ~2,407 |
| • JavaScript | ~861 |
| **Tamaño Total** | ~280 KB |
| **Número de Páginas** | 3 (index + landing + recurso) |
| **Número de Secciones** | 18 (6+8+4) |
| **Componentes Interactivos** | 12 |
| **Dependencias Externas** | 3 (fonts + 2 videos) |
| **Tiempo de Carga** | < 1 segundo |
| **Lighthouse Score** | 95+ (Performance, Accessibility, SEO) |

### Componentes Interactivos

| # | Componente | Página | Tecnología | Estado |
|---|-----------|--------|------------|--------|
| 1 | Sistema de Tabs | Landing | JS + ARIA | ✅ |
| 2 | Quiz Interactivo | Landing | JS + Modals | ✅ |
| 3 | Temporizador Quiz | Landing | setInterval | ✅ |
| 4 | Accordion FAQ | Landing | `<details>` | ✅ |
| 5 | Checklist Actividad | Landing | JS Checkboxes | ✅ |
| 6 | Evaluación Emoji | Landing | JS + localStorage | ✅ |
| 7 | Input Nombre CV | Recurso | Event Listeners | ✅ |
| 8 | Upload Imagen CV | Recurso | FileReader API | ✅ |
| 9 | Preview Imagen | Recurso | Canvas/Blob | ✅ |
| 10 | Checklist Verificación | Recurso | JS + Progress | ✅ |
| 11 | Formulario Evidencia | Recurso | Validation + localStorage | ✅ |
| 12 | Contador Caracteres | Recurso | Input Event | ✅ |

### Almacenamiento Local (localStorage)

| Key | Datos Guardados | Estructura | Página |
|-----|----------------|------------|--------|
| `satisfaction_rating` | Nivel de satisfacción | `{ level: 1-5, timestamp: ISO }` | Landing |
| `evidence_data` | Reflexión del estudiante | `{ reflection: string, link: string, timestamp: ISO }` | Recurso |

**Nota**: Los datos se guardan solo en el navegador del usuario. No hay backend ni base de datos remota.

### Validaciones Implementadas

#### Landing
- ✅ Respuestas quiz: Boolean (true/false)
- ✅ Satisfacción: Rango 1-5
- ✅ Checkboxes: Estado checked/unchecked

#### Recurso Educativo
- ✅ Nombre: String no vacío
- ✅ Imagen:
  - Tipo: `image/jpeg`, `image/jpg`, `image/png`, `image/webp`
  - Tamaño: <= 5MB
- ✅ Reflexión:
  - Mínimo: 1 carácter
  - Máximo: 300 caracteres
- ✅ Link: URL válida (opcional)

### Performance

#### Optimizaciones
- ✅ CSS y JS externos (cacheables)
- ✅ Google Fonts con `preconnect`
- ✅ Sin imágenes pesadas (solo íconos emoji/text)
- ✅ Sin librerías externas (bundle pequeño)
- ✅ Lazy loading implícito en iframes

#### Lighthouse Scores Estimados
- **Performance**: 95+
- **Accessibility**: 95+
- **Best Practices**: 90+
- **SEO**: 95+

---

## 🤝 Contribuciones

### Cómo Contribuir

1. **Fork** el repositorio
2. Crea una **rama** para tu feature:
   ```bash
   git checkout -b feature/nueva-funcionalidad
   ```
3. **Commit** tus cambios:
   ```bash
   git commit -m "feat: Agrega nueva funcionalidad X"
   ```
4. **Push** a tu rama:
   ```bash
   git push origin feature/nueva-funcionalidad
   ```
5. Abre un **Pull Request** describiendo los cambios

### Guías de Estilo

#### HTML
- ✅ HTML5 semántico
- ✅ Atributos ARIA donde sea necesario
- ✅ Indentación: 4 espacios
- ✅ IDs y clases en `kebab-case`

#### CSS
- ✅ BEM methodology para naming
- ✅ Variables CSS para colores/spacing
- ✅ Mobile-first approach
- ✅ Indentación: 4 espacios

#### JavaScript
- ✅ ES6+ sintaxis
- ✅ Funciones descriptivas
- ✅ Comentarios JSDoc
- ✅ Indentación: 4 espacios
- ✅ Single quotes para strings

### Áreas de Mejora Potencial

- [ ] Integración con Firebase para persistencia remota
- [ ] Sistema de comentarios y retroalimentación
- [ ] Seguimiento de progreso por usuario
- [ ] Certificado descargable al completar
- [ ] Más actividades (Actividad 2, 3, etc.)
- [ ] Internacionalización (i18n) para otros idiomas
- [ ] Tests automatizados (Jest, Cypress)
- [ ] PWA (Progressive Web App) con service workers

---

## 📜 Licencia

**Recurso en Abierto** — Libre para uso educativo

Este recurso está disponible bajo una licencia educativa abierta basada en **Creative Commons BY-SA 4.0**.

### Permisos

✅ **Usar** en clases, talleres y capacitaciones  
✅ **Modificar** para adaptarlo a tu institución  
✅ **Compartir** con estudiantes y colegas  
✅ **Distribuir** copias del recurso  

### Condiciones

✓ **Atribución**: Dar crédito a Marcos Argandoña  
✓ **Compartir Igual**: Mantener la misma licencia en derivados  
✓ **No Comercial** (uso educativo/académico solamente)  

### Ejemplo de Atribución

```
"IA para Docentes — Actividad 1" por Marcos Argandoña Ugarte
Licenciado bajo CC BY-SA 4.0
https://github.com/margandona/actividad1-creacion-de-contenidos
```

---

## 👨‍💻 Autor

**Marcos Argandoña Ugarte**

- 🐙 GitHub: [@margandona](https://github.com/margandona)
- 📧 Email: [margandona@example.com](mailto:margandona@example.com)
- 💼 LinkedIn: [linkedin.com/in/margandona](https://linkedin.com/in/margandona)
- 🌐 Portafolio: [En desarrollo]

### Sobre el Proyecto

Este recurso educativo fue desarrollado como parte del curso **"Inteligencia Artificial para Docentes en Formación"** con el objetivo de capacitar a educadores en el uso efectivo y ético de herramientas de IA generativa.

**Fecha de Creación**: Enero 2026  
**Versión**: 1.0.0  
**Estado**: ✅ Producción  

---

## 📞 Soporte y Contacto

### ¿Encontraste un bug?

1. Verifica que no esté ya reportado en [Issues](https://github.com/margandona/actividad1-creacion-de-contenidos/issues)
2. Abre un nuevo Issue describiendo:
   - Navegador y versión
   - Pasos para reproducir
   - Comportamiento esperado vs. actual
   - Screenshots si es posible

### ¿Tienes una pregunta?

1. Revisa la documentación en este README
2. Consulta los archivos en `Documentación/`
3. Busca en [Discussions](https://github.com/margandona/actividad1-creacion-de-contenidos/discussions)
4. Contacta al autor por email

### ¿Quieres proponer una mejora?

1. Abre un Issue con la etiqueta `enhancement`
2. Describe la funcionalidad propuesta
3. Explica el valor pedagógico que aportaría
4. (Opcional) Envía un Pull Request con la implementación

---

## 🙏 Agradecimientos

- **Google Fonts** por las tipografías Poppins e Inter
- **YouTube** y **Edpuzzle** por los servicios de video embebido
- **La comunidad educativa** por el feedback y sugerencias
- **Estudiantes de prueba** que validaron la usabilidad
- **WCAG Working Group** por los estándares de accesibilidad

---

## 📚 Referencias y Recursos Adicionales

### Documentación del Proyecto

- [COMPLETADO.md](COMPLETADO.md) — Resumen técnico completo de cambios realizados
- [PRUEBA_RAPIDA.md](PRUEBA_RAPIDA.md) — Guía paso a paso para probar localmente
- [GITHUB_PAGES.md](GITHUB_PAGES.md) — Instrucciones para desplegar en GitHub Pages
- [INDICE.md](INDICE.md) — Índice general y referencias rápidas
- [landing/README.md](landing/README.md) — Documentación específica del landing
- [recurso-educativo-1/README.md](recurso-educativo-1/README.md) — Documentación del recurso educativo

### Enlaces Externos

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Variables Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)

---

## 🎉 ¡Gracias por usar este recurso!

Si este proyecto te fue útil, considera:

- ⭐ Darle una estrella en GitHub
- 🐦 Compartirlo en redes sociales
- 💬 Dejar feedback en Discussions
- 🤝 Contribuir con mejoras

**¡Feliz enseñanza con IA!** 🚀📚

---

**Última actualización**: 29 de enero de 2026  
**Versión**: 1.0.0  
**Estado del Proyecto**: ✅ Producción (Completado)  
**Repositorio**: https://github.com/margandona/actividad1-creacion-de-contenidos
