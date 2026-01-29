# 🚀 Guía: Subir a GitHub

## Instrucciones Paso a Paso

### Paso 1: Abre PowerShell

1. Presiona `Win + X` y selecciona **Windows PowerShell (Admin)** o **Terminal**
2. O busca "PowerShell" en el menú inicio

### Paso 2: Navega a la Carpeta del Proyecto

```powershell
cd "c:\Users\marga\Desktop\NeekWorld\master\curso 1\actividad_1\actividad1"
```

### Paso 3: Inicializa Git (si es la primera vez)

```powershell
git init
git config user.name "Margandona"
git config user.email "tu.email@example.com"
```

**Nota:** Reemplaza con tu email real.

### Paso 4: Agrega Todos los Archivos

```powershell
git add .
```

### Paso 5: Crea el Primer Commit

```powershell
git commit -m "Primera carga: Actividad 1 - Creación de Imagen Profesional con IA"
```

### Paso 6: Agrega el Repositorio Remoto

```powershell
git remote add origin https://github.com/margandona/actividad1-creacion-de-contenidos.git
```

### Paso 7: Renombra la rama a 'main' (si es necesario)

```powershell
git branch -M main
```

### Paso 8: Sube a GitHub

```powershell
git push -u origin main
```

Si te pide contraseña, debes usar un **Personal Access Token** (no tu contraseña directa):

1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Crea un nuevo token con permisos `repo`
3. Copia el token
4. En PowerShell, cuando te pida contraseña, pega el token

---

## ✅ Verificación

Si ves esto, ¡todo fue exitoso! ✓

```
Enumerating objects: X, done.
Counting objects: 100% (X/X), done.
Delta compression using up to X threads
Compressing objects: 100% (X/X), done.
Writing objects: 100% (X/X), X.XX MiB | X.XX MiB/s, done.
Total X (delta X), reused 0 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (X/X), done.
To https://github.com/margandona/actividad1-creacion-de-contenidos.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

---

## 📋 Próximos Pasos

### 1. Habilitar GitHub Pages (Opcional pero Recomendado)

1. Ve a tu repositorio en GitHub.com
2. Settings → Pages
3. Branch: `main`
4. Folder: `/ (root)`
5. Click en **Save**

Tu sitio estará en:
```
https://margandona.github.io/actividad1-creacion-de-contenidos/
```

### 2. Hacer Cambios Futuros

Cuando necesites actualizar:

```powershell
# Haz cambios en los archivos

# Luego sube:
git add .
git commit -m "Descripción del cambio"
git push
```

### 3. Ver tu Repositorio

Abre en navegador:
```
https://github.com/margandona/actividad1-creacion-de-contenidos
```

---

## 🐛 Troubleshooting

### Error: "fatal: not a git repository"

```powershell
# Asegúrate de estar en la carpeta correcta:
cd "c:\Users\marga\Desktop\NeekWorld\master\curso 1\actividad_1\actividad1"
pwd  # Verifica que estés en la ruta correcta
```

### Error: "permission denied" o "authentication failed"

```powershell
# Configura credenciales globales:
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@example.com"

# O crea un Personal Access Token en GitHub
# y úsalo como contraseña
```

### Error: "fatal: 'origin' does not appear to be a 'git' repository"

```powershell
# Verifica que el remote está configurado:
git remote -v

# Si no está, agrégalo:
git remote add origin https://github.com/margandona/actividad1-creacion-de-contenidos.git
```

### Los cambios no aparecen en GitHub

```powershell
# Asegúrate de haber hecho push:
git status  # Verifica cambios pendientes

git add .
git commit -m "Mensaje descriptivo"
git push
```

---

## 📚 Referencias Rápidas

```powershell
# Ver estado actual
git status

# Ver historial de commits
git log

# Ver remotes configurados
git remote -v

# Crear una rama nueva (opcional)
git branch nueva-rama
git checkout nueva-rama

# Descargar cambios del servidor
git pull

# Ver diferencias
git diff

# Deshacer último commit (cuidado!)
git reset --soft HEAD~1
```

---

## ✨ Características Especiales en GitHub

### Badge en README

Puedes agregar badges al README para que se vea profesional:

```markdown
![GitHub stars](https://img.shields.io/github/stars/margandona/actividad1-creacion-de-contenidos)
![License](https://img.shields.io/badge/license-Educativo%20Libre-blue)
![Status](https://img.shields.io/badge/status-Active-success)
```

### Releases (Versiones)

Puedes crear releases en GitHub:
1. Ve a Releases
2. Draft a new release
3. Tag: `v1.0.0`
4. Describe los cambios

---

## 🎉 ¡Listo!

Tu repositorio ahora está en GitHub. Puedes:

- ✅ Compartir el enlace con otros
- ✅ Colaborar con colegas
- ✅ Hacer seguimiento de cambios
- ✅ Habilitar GitHub Pages para sitio en vivo
- ✅ Usar GitHub Issues para bugs/features

**URL del repositorio:**
```
https://github.com/margandona/actividad1-creacion-de-contenidos
```

**URL de GitHub Pages (cuando esté habilitado):**
```
https://margandona.github.io/actividad1-creacion-de-contenidos/
```

---

**¿Preguntas?** Revisa la [documentación oficial de GitHub](https://docs.github.com/en/get-started)
