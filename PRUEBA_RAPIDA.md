# 🧪 Guía de Prueba Rápida

## ✅ Pasos para Verificar que Todo Funciona

### 1. Abrir Página Principal
```
📂 Abre: ./index.html
🔍 Verifica:
   - ✓ Página cargada con fondo oscuro
   - ✓ Título "IA para Docentes"
   - ✓ Botón verde "🚀 Comenzar Actividad 1"
```

### 2. Hacer Clic en "Comenzar Actividad 1"
```
🖱️ Acción: Click en botón
🔍 Verifica:
   - ✓ Se abre ./landing/index.html
   - ✓ URL en navegador: .../landing/index.html
   - ✓ Página tiene 8 secciones principales
```

### 3. Probar Videos
```
📹 YouTube:
   - ✓ Iframe visible en sección "Recurso Visual"
   - ✓ Puedes hacer play
   - ✓ URL: https://www.youtube.com/embed/Szrw7RZz4Uc

🎬 Edpuzzle:
   - ✓ Iframe visible en sección "Interactividad"
   - ✓ Puedes interactuar
   - ✓ URL: https://edpuzzle.com/media/697ab88b01aec4016e621423
```

### 4. Probar Textarea de Reflexión
```
📝 Ubicación: Sección "Actividad"
   1. Haz scroll hasta ver "Tu Reflexión"
   2. Haz click en textarea
   3. Escribe algo (ej: "Esta es mi reflexión sobre IA")
   
🔍 Verifica:
   - ✓ Contador cambia en tiempo real
   - ✓ Muestra "X / 200 caracteres recomendados"
   - ✓ Permite escribir hasta 300 caracteres
   - ✓ Si excedes 200: "X / 200 caracteres (excedido)" en rojo
```

### 5. Enviar Reflexión
```
✅ Acción:
   1. Escribe algo en textarea
   2. Haz click en botón "✅ Enviar Reflexión"
   
🔍 Verifica:
   - ✓ Aparece mensaje verde: "✓ ¡Gracias por tu reflexión!"
   - ✓ Mensaje dice: "Tu aporte ha sido registrado exitosamente."
   - ✓ El textarea se limpia
   - ✓ Contador vuelve a "0 / 200"
   - ✓ Botón cambia a "✓ Reflexión Enviada"
```

### 6. Probar Caritas de Satisfacción
```
😊 Ubicación: Al final de la página, antes del footer
   1. Haz scroll hasta el final
   2. Verás "¿Cómo estuvo tu experiencia?"
   3. 5 emojis: 😞 😐 🙂 😊 😄
   
🔍 Verifica al hacer click en cada emoji:
   - ✓ Emoji se destaca (borde y fondo)
   - ✓ Aparece mensaje de feedback
   - ✓ Mensajes personalizados por emoji:
      😞 → "Entendemos que hubo dificultades..."
      😐 → "Hay cosas que podemos mejorar..."
      🙂 → "Nos alegra que te haya parecido aceptable..."
      😊 → "¡Me alegra que te haya gustado!..."
      😄 → "¡Excelente! Nos encanta que..."
```

### 7. Probar Botón Volver
```
🔗 Ubicación: Al final, bajo "¿Cómo estuvo tu experiencia?"
   1. Haz click en "Volver a la página principal"
   
🔍 Verifica:
   - ✓ Regresa a ./index.html
   - ✓ URL en navegador: .../index.html
   - ✓ Botón "Comenzar" está visible
```

### 8. Abrir DevTools (F12) para Verificar

```javascript
// En consola del navegador, ejecuta:

// Ver datos guardados de reflexiones
console.log('Reflexiones guardadas:');
for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith('evidence_')) {
        console.log(JSON.parse(localStorage[key]));
    }
}

// Ver datos guardados de satisfacción
console.log('Satisfacciones guardadas:');
for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith('satisfaction_')) {
        console.log(JSON.parse(localStorage[key]));
    }
}
```

### 9. Verificar Responsividad

```
📱 Desktop (1024px+)
   ✓ Abre en navegador desktop
   ✓ Verifica todos los elementos están bien alineados

📱 Tablet (768px)
   ✓ Presiona F12 (DevTools)
   ✓ Click en icono de responsive design
   ✓ Selecciona "iPad" o tamaño 768px
   ✓ Verifica que se adapte correctamente

📱 Mobile (360px)
   ✓ Selecciona tamaño 360px
   ✓ Verifica:
      - Botones son clickeables
      - Textarea es legible
      - Emojis se ven claramente
      - Texto es legible
```

### 10. Verificar Accesibilidad

```
⌨️ Navegación por Teclado:
   1. Presiona TAB
   2. Verifica que puedas navegar entre:
      - Botones
      - Textarea
      - Links
      - Emojis (con Enter/Espacio)
   
👁️ Focus Visible:
   ✓ Al hacer TAB, ves un borde azul alrededor de elementos
   ✓ Borde tiene 3px de ancho (bien visible)
```

---

## 🐛 Troubleshooting

### ❌ Videos no se cargan
```
Solución:
   1. Verifica conexión a internet
   2. Abre https://www.youtube.com directamente
   3. Si YouTube bloqueado, es problema de red/firewall
```

### ❌ Mensaje de éxito no aparece
```
Solución:
   1. Verifica que textarea no esté vacío
   2. Abre DevTools (F12) → Console
   3. Busca mensajes de error en rojo
   4. Si hay error, copia y pega aquí
```

### ❌ Emojis no responden al click
```
Solución:
   1. Verifica que estés haciendo click en el emoji
   2. Prueba con teclado (TAB + ENTER)
   3. Abre DevTools → Console
   4. Busca errores
```

### ❌ Datos no se guardan
```
Nota:
   ✓ Datos se guardan en localStorage (no base de datos)
   ✓ Si cierras navegador, pueden borrarse
   ✓ Si bloqueaste localStorage, abre DevTools:
      Settings → Storage → cookies → Allow all
```

---

## 📊 Checklist Final

```
PÁGINA PRINCIPAL
[ ] ✓ Abre sin errores
[ ] ✓ Botón "Comenzar" enlaza a landing
[ ] ✓ Responsive en móvil/tablet/desktop
[ ] ✓ Estilo dark academic

VIDEOS
[ ] ✓ YouTube se carga
[ ] ✓ YouTube es reproducible
[ ] ✓ Edpuzzle se carga
[ ] ✓ Edpuzzle es interactivo

FORMULARIO DE REFLEXIÓN
[ ] ✓ Textarea es visible
[ ] ✓ Contador funciona
[ ] ✓ Botón "Enviar" funciona
[ ] ✓ Mensaje de éxito aparece
[ ] ✓ Datos se guardan

CARITAS DE SATISFACCIÓN
[ ] ✓ 5 emojis visibles
[ ] ✓ Cada emoji es clickeable
[ ] ✓ Se resalta al seleccionar
[ ] ✓ Mensaje personalizado aparece
[ ] ✓ Todos los 5 mensajes son diferentes

NAVEGACIÓN
[ ] ✓ Botón "Volver" funciona
[ ] ✓ Regresa a página principal
[ ] ✓ TAB navega entre elementos
[ ] ✓ Enter activa botones

ACCESIBILIDAD
[ ] ✓ Focus rings visibles (azul)
[ ] ✓ Contraste suficiente (texto legible)
[ ] ✓ Labels descriptivos en formularios
[ ] ✓ ARIA labels en emojis
```

---

## 🎉 ¡Si todo esto funciona, el proyecto está 100% completado!

**Duración de prueba:** 5-10 minutos  
**Dificultad:** Muy fácil (solo clicks y escritura)
