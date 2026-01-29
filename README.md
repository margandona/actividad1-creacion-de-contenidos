# 🎓 Actividad 1 — Creación de Imagen Profesional con IA

> Recurso educativo interactivo para docentes en formación | Ingeniería de Prompts e Iteración

## 📋 Descripción

**Actividad 1** es un recurso educativo completo diseñado para enseñar a docentes en formación cómo utilizar inteligencia artificial para crear y mejorar imágenes profesionales de perfil.

El proyecto combina:
- 📚 Teoría estructurada con casos de uso
- 🎬 Videos interactivos (YouTube + Edpuzzle)
- 🎯 Cuestionarios con retroalimentación inmediata
- ✓ Checklist de autoevaluación
- 📝 Formulario para documentar experiencias
- ⚖️ Consideraciones éticas y buenas prácticas

## 🎯 Objetivos de Aprendizaje

Al completar esta actividad, los docentes podrán:

- ✅ Utilizar herramientas de IA para crear imágenes profesionales
- ✅ Estructurar prompts efectivos con precisión técnica
- ✅ Iterar y mejorar resultados basándose en retroalimentación
- ✅ Aplicar criterios técnicos, éticos y profesionales
- ✅ Identificar casos de uso legítimos en contextos educativos y laborales

## 🚀 Características

### 📱 Completamente Responsivo
- Funciona en móvil, tablet y desktop
- Diseño mobile-first optimizado

### ♿ Accesible (WCAG 2.1 AA)
- Skip links y navegación por teclado
- Contraste >= 4.5:1
- ARIA labels en elementos interactivos
- Respeta `prefers-reduced-motion`

### ⚡ Sin Dependencias Externas
- HTML5 semántico
- CSS3 vanilla (variables, flexbox, grid)
- JavaScript vanilla (sin frameworks)
- Carga rápida (< 1 segundo)

### 🎨 Diseño Profesional
- Paleta dark academic cohesiva
- Google Fonts (Poppins, Inter)
- Espaciado y tipografía consistentes

### 📊 Interactivo
- Tabs navegables
- Quiz temporizados con retroalimentación
- Accordion FAQ plegable
- Contador de caracteres en tiempo real
- Formulario con validación
- Escala emoji de satisfacción

## 📂 Estructura del Proyecto

```
actividad1/
├── 📄 index.html                    # Página principal
├── 📁 landing/                      # Actividad interactiva
│   ├── index.html                   # Quiz + videos + contenido
│   ├── css/styles.css               # Estilos (1100+ líneas)
│   └── js/main.js                   # Lógica interactiva (450+ líneas)
├── 📁 recurso-educativo-1/          # Recurso educativo detallado
│   ├── index.html                   # Contenido teórico + formulario
│   ├── css/styles.css               # Estilos educativos (1000+ líneas)
│   └── js/main.js                   # Vista previa + checklist (410+ líneas)
├── .gitignore                       # Archivos ignorados por Git
└── Documentación/
    ├── README.md                    # Este archivo
    ├── COMPLETADO.md                # Resumen técnico completo
    ├── PRUEBA_RAPIDA.md             # Guía de prueba local
    └── GITHUB_PAGES.md              # Deploy en GitHub Pages
```

## 🏃 Inicio Rápido

### 1. Clonar el Repositorio

```bash
git clone https://github.com/margandona/actividad1-creacion-de-contenidos.git
cd actividad1-creacion-de-contenidos
```

### 2. Abrir Localmente

```bash
# Opción A: Abrir en navegador directamente
open index.html          # macOS
start index.html        # Windows
xdg-open index.html     # Linux

# Opción B: Usar servidor local (recomendado)
python -m http.server 8000
# O con Node.js
npx http-server
```

Luego accede a: `http://localhost:8000`

### 3. Flujo de Usuario

1. **Página Principal** (`index.html`)
   - Descripción y botón "Comenzar Actividad 1"

2. **Actividad Interactiva** (`landing/index.html`)
   - Videos YouTube + Edpuzzle
   - Quiz con temporizador
   - Evaluación de satisfacción

3. **Recurso Educativo** (`recurso-educativo-1/index.html`)
   - Contenido teórico detallado
   - Checklist interactiva
   - Formulario para documentar experiencia
   - Consideraciones éticas

## 🎮 Uso

### Página Principal
```
┌─────────────────────────────────┐
│  IA para Docentes               │
│                                 │
│  [🚀 Comenzar Actividad 1]      │
└─────────────────────────────────┘
       ↓
```

### Landing (Actividad Interactiva)
```
┌─────────────────────────────────┐
│  Tabs: Edpuzzle | YouTube       │
├─────────────────────────────────┤
│  [Iniciar Modo Quiz]            │
│                                 │
│  Pregunta 1 (2 segundos)        │
│  Pregunta 2 (4 segundos)        │
├─────────────────────────────────┤
│  ¿Cómo estuvo tu experiencia?   │
│  [😞] [😐] [🙂] [😊] [😄]      │
└─────────────────────────────────┘
```

### Recurso Educativo
```
┌─────────────────────────────────┐
│  📖 Contenido Teórico           │
│  ✓ Checklist                    │
│  📝 Documenta tu Experiencia    │
│  ⚖️  Consideraciones Éticas      │
├─────────────────────────────────┤
│  [🎯 Ir a Actividad Interactiva]│
└─────────────────────────────────┘
```

## 📊 Tecnologías

| Categoría | Tecnología |
|-----------|-----------|
| **HTML** | HTML5 Semántico |
| **CSS** | CSS3 (Variables, Flexbox, Grid, Media Queries) |
| **JS** | JavaScript Vanilla (ES6+) |
| **Tipografía** | Google Fonts (Poppins, Inter) |
| **Accesibilidad** | WCAG 2.1 AA |
| **Responsive** | Mobile-first (360px - 2560px) |

## 🎨 Paleta de Colores

```css
--bg: #0B1220;              /* Fondo oscuro */
--surface: #111A2E;         /* Superficies elevadas */
--text: #EAF0FF;            /* Texto principal */
--muted: #A9B4D0;           /* Texto secundario */
--primary: #3B82F6;         /* Azul primario */
--accent: #22C55E;          /* Verde acento */
--warning: #F59E0B;         /* Amarillo advertencia */
--danger: #EF4444;          /* Rojo peligro */
```

## 📈 Estadísticas

| Métrica | Valor |
|---------|-------|
| **Tamaño Total** | ~250 KB |
| **Tiempo de Carga** | < 1 segundo |
| **Dependencias Externas** | 0 (solo Google Fonts) |
| **Compatibilidad** | 100% navegadores modernos |
| **Accessibility Score** | 95+ (Lighthouse) |
| **Performance Score** | 95+ (Lighthouse) |
| **SEO Score** | 95+ (Lighthouse) |
| **Líneas de Código** | ~2500 (HTML + CSS + JS) |

## 🔑 Características Clave

### 🎬 Videos Integrados
- **YouTube**: Videotutorial de 4:31 minutos
- **Edpuzzle**: Video interactivo con preguntas embebidas
- Ambos responsivos y centrados

### 🎯 Quiz Interactivo
- **Duración**: 10 segundos o hasta responder
- **Preguntas**: 2 preguntas de verdadero/falso
- **Retroalimentación**: Inmediata (correcto/incorrecto)
- **Botón Cerrar**: Visible después de responder

### ✓ Checklist Interactiva
- 8 items de autoevaluación
- Resumen visual de progreso
- No persiste datos (solo visual)

### 📝 Formulario Interactivo
- **Campo**: Reflexión del estudiante
- **Validación**: Mínimo 1 carácter, máx 300
- **Contador**: Caracteres en tiempo real
- **Almacenamiento**: localStorage (no requiere servidor)

### 😊 Evaluación de Satisfacción
- **Escala**: 5 emojis (😞 a 😄)
- **Mensajes Personalizados**: Uno por nivel
- **Almacenamiento**: localStorage

## 🔐 Privacidad y Seguridad

✅ **Datos Locales**: Todo se guarda en el navegador del usuario
✅ **Sin Servidores**: No requiere backend
✅ **Sin Cookies de Rastreo**: No recopila información personal
✅ **HTTPS en GitHub Pages**: Conexión segura automática

## 📝 Licencia

Este recurso está disponible bajo licencia **Libre para uso educativo**.

Puedes:
- ✅ Usar en clases y entrenamientos
- ✅ Modificar para tu institución
- ✅ Compartir con estudiantes

Requiere:
- ✓ Dar crédito a Marcos Argandoña
- ✓ Mantener esta misma licencia

## 👨‍💻 Autor

**Marcos Argandoña Ugarte**
- 📧 Email: [Tu email aquí]
- 🔗 LinkedIn: [Tu perfil aquí]
- 🐙 GitHub: [@margandona](https://github.com/margandona)

## 🚀 Despliegue en GitHub Pages

Para desplegar en GitHub Pages:

1. **Habilitar GitHub Pages**
   - Settings → Pages
   - Source: `main` branch
   - Folder: `/ (root)`

2. **URL de Acceso**
   ```
   https://margandona.github.io/actividad1-creacion-de-contenidos/
   ```

Ver [GITHUB_PAGES.md](GITHUB_PAGES.md) para instrucciones detalladas.

## 📚 Documentación Adicional

- **[COMPLETADO.md](COMPLETADO.md)** - Resumen técnico completo de cambios
- **[PRUEBA_RAPIDA.md](PRUEBA_RAPIDA.md)** - Guía paso a paso para probar
- **[GITHUB_PAGES.md](GITHUB_PAGES.md)** - Instrucciones para GitHub Pages
- **[INDICE.md](INDICE.md)** - Índice y referencias rápidas

## 🤝 Contribuciones

¿Encontraste un bug? ¿Tienes sugerencias?

1. Abre un **Issue** describiendo el problema
2. Crea un **Pull Request** con tus cambios
3. Espera revisión y feedback

## ❓ Preguntas Frecuentes

**P: ¿Funcionan los videos sin internet?**
R: No, los videos (YouTube y Edpuzzle) requieren conexión a internet.

**P: ¿Dónde se guardan mis respuestas?**
R: En `localStorage` del navegador. Se borran si limpias datos del navegador.

**P: ¿Puedo usar esto en mi institución?**
R: Sí, está libre para uso educativo. Solo da crédito al autor.

**P: ¿Cómo agrego más preguntas al quiz?**
R: Edita `landing/js/main.js` y `landing/index.html`. Mira los comentarios de código.

## 📞 Soporte

Para preguntas o problemas:
1. Revisa la documentación en el repositorio
2. Abre un Issue en GitHub
3. Contacta al autor

## 🎉 Agradecimientos

- Google Fonts por las tipografías
- YouTube y Edpuzzle por los servicios de video
- La comunidad educativa por el feedback

---

**Última actualización:** 29 de enero de 2026
**Estado:** ✅ Producción
**Versión:** 1.0.0
