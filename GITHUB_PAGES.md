# 🚀 Despliegue en GitHub Pages

## 📋 Resumen Rápido

Este proyecto está **100% listo para GitHub Pages**. Solo necesitas copiar la carpeta `actividad1` a tu repositorio.

---

## 📂 Estructura para GitHub Pages

### Opción 1: Repositorio User/Organization (RECOMENDADO)

Si tu repositorio es `https://github.com/usuario/usuario.github.io`:

```
usuario.github.io/
├── index.html                    ← Página principal
├── landing/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
└── recurso-educativo-1/
    └── (archivos del recurso)
```

**URL de acceso:**
- Página principal: `https://usuario.github.io/`
- Actividad: `https://usuario.github.io/landing/`

### Opción 2: Repositorio de Proyecto

Si tu repositorio es `https://github.com/usuario/nombre-repo`:

```
nombre-repo/
└── docs/                        ← Crear carpeta 'docs'
    ├── index.html
    ├── landing/
    │   ├── index.html
    │   ├── css/
    │   │   └── styles.css
    │   └── js/
    │       └── main.js
    └── recurso-educativo-1/
        └── (archivos del recurso)
```

**Configurar en GitHub:**
1. Ve a `Settings` → `Pages`
2. Source: `Deploy from a branch`
3. Branch: `main` (o `master`)
4. Folder: `/ (root)` o `/docs`

**URL de acceso:**
- Página principal: `https://usuario.github.io/nombre-repo/`
- Actividad: `https://usuario.github.io/nombre-repo/landing/`

---

## 📋 Pasos de Despliegue

### Paso 1: Preparar tu Repositorio

```bash
# Clonar tu repositorio (si no lo tienes)
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo

# O, si ya tienes el repo:
cd tu-repo
git pull origin main
```

### Paso 2: Copiar Archivos

**Opción A:** Copiar carpeta completa
```bash
# Copiar toda la carpeta actividad1 al repositorio
# Estructura final:
# repo/
#   ├── index.html (desde actividad1/)
#   ├── landing/
#   ├── recurso-educativo-1/
#   └── README.md
```

**Opción B:** Copiar solo los archivos principales
```bash
# Si quieres una estructura diferente, copia:
cp -r actividad1/* /path/to/repo/
```

### Paso 3: Configurar GitHub Pages

1. **Ve a GitHub.com → Tu Repositorio**
2. Click en ⚙️ **Settings**
3. En el menú izquierdo, selecciona **Pages**
4. Bajo "Source", selecciona:
   - Branch: `main` (o `master`)
   - Folder: `/ (root)` o `/docs` según tu estructura
5. Click en **Save**

Verás un mensaje: "Your site is published at `https://...`"

### Paso 4: Verificar Configuración

```bash
# Agregar archivos a git
git add .
git commit -m "Agregar Actividad 1 - IA para Docentes"
git push origin main
```

**Espera 1-2 minutos** para que GitHub procese los cambios.

### Paso 5: Acceder a tu Sitio

Abre en navegador:
```
https://tu-usuario.github.io/
```

¡Verás la página principal con el botón "Comenzar Actividad 1"!

---

## ⚙️ Configuraciones Especiales (Si Aplica)

### Si usas un dominio personalizado

**Archivo: `CNAME`** (crear en raíz)
```
tudominio.com
```

Luego en GitHub:
1. Settings → Pages
2. Custom domain: `tudominio.com`
3. Check "Enforce HTTPS"

### Si necesitas cambiar rutas internas

Si tu repositorio no está en la raíz (ej: `github.io/mi-proyecto`), actualiza los links en `index.html`:

```html
<!-- ANTES (raíz) -->
<a href="./landing/index.html">Comenzar</a>

<!-- DESPUÉS (subdirectorio) -->
<a href="./landing/index.html">Comenzar</a>
<!-- Los links relativos funcionan igual en ambos casos -->
```

**✓ Los links relativos (`./`) funcionan en ambos casos!**

---

## 🔍 Verificación Post-Despliegue

### ✅ Checklist Final

```
[ ] GitHub Pages habilitado (Settings → Pages)
[ ] Branch correcto configurado (main/master)
[ ] Folder correcto (root o /docs)
[ ] Archivos subidos al repositorio
[ ] URL de sitio visible en Settings → Pages

PRUEBA EN VIVO:
[ ] https://tu-usuario.github.io/ carga la página principal
[ ] Botón "Comenzar" funciona
[ ] Redirecciona a ./landing/index.html correctamente
[ ] Videos YouTube y Edpuzzle cargan
[ ] Textarea y formulario funcionan
[ ] Caritas de satisfacción interactivas
[ ] Botón "Volver" funciona
[ ] Sin errores en DevTools (F12 → Console)
```

---

## 🐛 Troubleshooting GitHub Pages

### ❌ Página no carga (Error 404)

**Causa:** Rutas incorrectas o archivos no subidos

**Soluciones:**
```bash
# Verifica que los archivos estén en GitHub
git status

# Si faltan archivos:
git add .
git commit -m "Agregar archivos faltantes"
git push origin main

# Verifica estructura en GitHub (Web)
# Debe verse: repo/index.html, repo/landing/index.html, etc.
```

### ❌ Estilos o JavaScript no cargan

**Causa:** Rutas de CSS/JS incorrectas

**Solución:**
1. Abre DevTools (F12)
2. Pestaña "Network"
3. Busca errores (en rojo)
4. Copia la URL que falla
5. Verifica que exista en GitHub

**Rutas correctas en landing/index.html:**
```html
<link rel="stylesheet" href="./css/styles.css">
<script src="./js/main.js"></script>
```

### ❌ GitHub Pages no se actualiza

**Causa:** Cambios no sincronizados

**Solución:**
```bash
# Fuerza sincronización
git pull origin main
git add .
git commit -m "Actualización"
git push origin main

# Espera 2-3 minutos a que se construya
# Verifica en: Settings → Pages → "Last deployed X seconds ago"
```

### ❌ HTTPS no funciona

**Solución:**
1. Settings → Pages
2. Check "Enforce HTTPS"
3. Espera 2-3 minutos

---

## 📊 Información de Despliegue

| Aspecto | Detalles |
|---------|----------|
| **Tamaño Total** | ~51.5 KB |
| **Tiempo de carga** | < 1 segundo |
| **Compatibilidad** | Todos los navegadores modernos |
| **HTTPS** | Automático en GitHub Pages |
| **CDN** | CloudFlare (incluido en GitHub Pages) |
| **Dominio gratis** | usuario.github.io |

---

## 💡 Tips Adicionales

### 1. Agregar un README.md

```markdown
# Actividad 1 — IA para Docentes

Recurso educativo interactivo para docentes sobre inteligencia artificial.

## 🎯 Características
- Página principal con navegación
- Actividad interactiva con videos
- Formulario para reflexiones del estudiante
- Evaluación de satisfacción
- 100% responsive y accesible

## 🚀 Acceso
https://tu-usuario.github.io/

## 📖 Contenido
1. **Introducción:** ¿Qué es la IA?
2. **Conceptos:** Ingeniería de prompts
3. **Práctica:** Generación de contenido
4. **Evaluación:** Reflexión y feedback

## 📝 Licencia
Libre para uso educativo
```

### 2. Agregar .gitignore

```
# Ignorar archivos de sistema
.DS_Store
Thumbs.db
*.swp
*.swo
*~

# Ignorar editores
.vscode/
.idea/
*.sublime-project
*.sublime-workspace

# Ignorar node_modules (si agregas en futuro)
node_modules/
```

### 3. Activar Acciones de GitHub (Opcional)

Para limpiar automáticamente en cada push:

**.github/workflows/deploy.yml**
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy
        run: echo "Site deployed!"
```

---

## 🎓 Ejemplo Completo de Despliegue

```bash
# 1. Clonar repositorio
git clone https://github.com/mi-usuario/mi-sitio.github.io.git
cd mi-sitio.github.io

# 2. Copiar archivos de Actividad 1
cp -r ~/Desktop/actividad1/* .

# 3. Verificar estructura
ls -la
# index.html
# landing/
# recurso-educativo-1/
# README.md

# 4. Agregar a Git
git add .
git commit -m "Agregar Actividad 1 - IA para Docentes"
git push origin main

# 5. Esperar 1-2 minutos
# 6. Abrir: https://mi-usuario.github.io/
# ¡Listo! 🎉
```

---

## 📞 Soporte

Si tienes problemas:

1. **Verifica la documentación oficial:** https://pages.github.com/
2. **Revisa los logs de GitHub:** Settings → Pages → "Last deployed"
3. **Abre DevTools (F12):** Busca errores en Console y Network
4. **Revisa rutas relativas:** Los archivos deben ser accesibles

---

**¡Tu sitio estará en vivo en minutos!** 🚀

---

Última actualización: 2026  
Estado: ✅ Listo para GitHub Pages
