/**
 * RECURSO EDUCATIVO - ACTIVIDAD 1
 * JavaScript: Vista previa de imagen y checklist
 * Vanilla JS - Sin dependencias externas
 */

(function() {
    'use strict';

    // ============================================
    // GESTIÓN DEL NOMBRE EN EL CV
    // ============================================
    
    const nameInput = document.getElementById('name-input');
    const cvNameElement = document.querySelector('.cv-name');
    
    if (nameInput && cvNameElement) {
        nameInput.addEventListener('input', handleNameChange);
    }
    
    /**
     * Actualiza el nombre en el CV en tiempo real
     * @param {Event} event - Evento de input
     */
    function handleNameChange(event) {
        const name = event.target.value.trim();
        if (cvNameElement) {
            cvNameElement.textContent = name || 'Tu Nombre Completo';
        }
    }

    // ============================================
    // VISTA PREVIA DE IMAGEN (LOCAL PREVIEW)
    // ============================================
    
    const imageUploadInput = document.getElementById('image-upload');
    const previewImage = document.getElementById('preview-image');
    const imagePlaceholder = previewImage.nextElementSibling;
    
    if (imageUploadInput) {
        imageUploadInput.addEventListener('change', handleImageUpload);
    }
    
    /**
     * Maneja la carga de imagen desde input file
     * Muestra vista previa local en el CV sin subir al servidor
     * @param {Event} event - Evento de cambio del input
     */
    function handleImageUpload(event) {
        const file = event.target.files[0];
        
        // Validar que hay un archivo seleccionado
        if (!file) {
            return;
        }
        
        // Validar tipo de archivo
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            showNotification('Por favor, selecciona una imagen válida (JPG, PNG o WebP)', 'error');
            return;
        }
        
        // Validar tamaño (máximo 5MB)
        const maxSize = 5 * 1024 * 1024; // 5MB en bytes
        if (file.size > maxSize) {
            showNotification('La imagen es muy grande. El tamaño máximo es 5MB.', 'error');
            return;
        }
        
        // Crear FileReader para vista previa
        const reader = new FileReader();
        
        reader.onload = function(e) {
            // Actualizar la imagen en el CV
            previewImage.src = e.target.result;
            previewImage.style.display = 'block';
            
            // Ocultar placeholder si estaba visible
            if (imagePlaceholder) {
                imagePlaceholder.style.display = 'none';
            }
            
            // Añadir animación suave
            previewImage.style.animation = 'fadeIn 0.5s ease';
            
            // Notificar éxito
            showNotification('✅ Foto profesional agregada al CV', 'success');
            
            // Actualizar el alt de la imagen para accesibilidad
            previewImage.alt = `Foto profesional - ${file.name}`;
            
            // Scroll suave hacia la foto en el CV (parte superior)
            const cvPhotoContainer = document.querySelector('.cv-photo-container');
            if (cvPhotoContainer) {
                setTimeout(() => {
                    cvPhotoContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            }
        };
        
        reader.onerror = function() {
            showNotification('Error al cargar la imagen. Intenta de nuevo.', 'error');
        };
        
        // Leer el archivo como Data URL
        reader.readAsDataURL(file);
    }
    
    // ============================================
    // GESTIÓN DE CHECKLIST (NO PERSISTENTE)
    // ============================================
    
    const checklistItems = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    
    if (checklistItems.length > 0) {
        checklistItems.forEach(checkbox => {
            checkbox.addEventListener('change', handleChecklistChange);
        });
    }
    
    /**
     * Maneja cambios en el checklist
     * Añade feedback visual y accesible
     * @param {Event} event - Evento de cambio del checkbox
     */
    function handleChecklistChange(event) {
        const checkbox = event.target;
        const listItem = checkbox.closest('.checklist-item');
        
        // Añadir/remover clase visual
        if (checkbox.checked) {
            listItem.classList.add('checked');
            // Anuncio para lectores de pantalla
            announceToScreenReader(`Criterio marcado como completado`);
        } else {
            listItem.classList.remove('checked');
            announceToScreenReader(`Criterio desmarcado`);
        }
        
        // Actualizar contador de progreso (opcional)
        updateChecklistProgress();
    }
    
    /**
     * Actualiza el progreso del checklist
     * Muestra feedback visual del progreso total
     */
    function updateChecklistProgress() {
        const totalItems = checklistItems.length;
        const checkedItems = document.querySelectorAll('.checklist-item input[type="checkbox"]:checked').length;
        const percentage = Math.round((checkedItems / totalItems) * 100);
        
        // Buscar o crear elemento de progreso
        let progressElement = document.querySelector('.checklist-progress');
        if (!progressElement) {
            progressElement = document.createElement('div');
            progressElement.className = 'checklist-progress';
            progressElement.setAttribute('role', 'status');
            progressElement.setAttribute('aria-live', 'polite');
            
            const checklistSummary = document.querySelector('.checklist-summary');
            if (checklistSummary) {
                checklistSummary.insertBefore(progressElement, checklistSummary.firstChild);
            }
        }
        
        // Actualizar contenido
        if (percentage === 100) {
            progressElement.innerHTML = `<p style="color: var(--accent); font-weight: 600;">✅ ¡Checklist completo! (${checkedItems}/${totalItems})</p>`;
        } else if (checkedItems > 0) {
            progressElement.innerHTML = `<p style="color: var(--primary-2);">Progreso: ${checkedItems}/${totalItems} criterios (${percentage}%)</p>`;
        } else {
            progressElement.innerHTML = '';
        }
    }
    
    // ============================================
    // SISTEMA DE NOTIFICACIONES
    // ============================================
    
    /**
     * Muestra notificación temporal
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo: 'success', 'error', 'info'
     */
    function showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.setAttribute('role', 'alert');
        notification.setAttribute('aria-live', 'assertive');
        notification.textContent = message;
        
        // Estilos inline para notificación
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            boxShadow: 'var(--shadow)',
            zIndex: '9999',
            maxWidth: '400px',
            fontSize: '0.875rem',
            fontWeight: '500',
            animation: 'slideIn 0.3s ease',
            backgroundColor: type === 'success' ? 'var(--accent)' : 
                           type === 'error' ? 'var(--danger)' : 'var(--primary)',
            color: 'white'
        });
        
        // Añadir al body
        document.body.appendChild(notification);
        
        // Remover después de 4 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
    
    // ============================================
    // UTILIDADES DE ACCESIBILIDAD
    // ============================================
    
    /**
     * Anuncia mensaje a lectores de pantalla
     * @param {string} message - Mensaje a anunciar
     */
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'visually-hidden';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        // Remover después de 1 segundo
        setTimeout(() => {
            if (announcement.parentNode) {
                announcement.parentNode.removeChild(announcement);
            }
        }, 1000);
    }
    
    // ============================================
    // SMOOTH SCROLL PARA ENLACES INTERNOS
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorar href="#" vacíos
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Establecer focus para accesibilidad
                target.setAttribute('tabindex', '-1');
                target.focus();
            }
        });
    });
    
    // ============================================
    // ANIMACIONES CSS (insertar estilos dinámicos)
    // ============================================
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: scale(0.95);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        .checklist-item.checked {
            opacity: 0.7;
        }
        
        .checklist-progress {
            padding: 1rem;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 6px;
            margin-bottom: 1rem;
            text-align: center;
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // FORMULARIO DE EVIDENCIA
    // ============================================
    
    /**
     * Inicializa el formulario de evidencias
     */
    function initEvidenceForm() {
        const evidenceForm = document.getElementById('evidence-form');
        const reflectionInput = document.getElementById('reflection-input');
        const charCount = document.getElementById('char-count');

        if (!evidenceForm) return;

        // Contador de caracteres
        if (reflectionInput) {
            reflectionInput.addEventListener('input', () => {
                const currentLength = reflectionInput.value.length;
                const recommendedLength = 200;
                
                if (currentLength > recommendedLength) {
                    charCount.textContent = `${currentLength} / ${recommendedLength} caracteres (excedido)`;
                    charCount.style.color = 'var(--warning)';
                } else {
                    charCount.textContent = `${currentLength} / ${recommendedLength} caracteres recomendados`;
                    charCount.style.color = 'var(--muted)';
                }
            });
        }

        // Envío del formulario
        evidenceForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const reflection = reflectionInput.value.trim();

            if (!reflection) {
                alert('Por favor, escribe tu reflexión antes de enviar.');
                reflectionInput.focus();
                return;
            }

            // Mostrar mensaje de éxito
            const successMessage = document.getElementById('success-message');
            successMessage.style.display = 'flex';

            // Scroll al mensaje
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Deshabilitar el botón
            const submitBtn = evidenceForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = '✓ Reflexión Enviada';

            // Guardar en localStorage
            const evidence = {
                reflection: reflection,
                link: document.getElementById('link-input').value.trim(),
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('evidence_' + Date.now(), JSON.stringify(evidence));

            console.log('Reflexión guardada:', evidence);
        });
    }

    // Inicializar formulario de evidencia
    initEvidenceForm();
    
    // ============================================
    // INICIALIZACIÓN
    // ============================================
    
    console.log('✅ Recurso Educativo - Sistema cargado correctamente');
    console.log('📋 Funcionalidades activas:');
    console.log('  - Vista previa de imagen');
    console.log('  - Checklist interactivo');
    console.log('  - Formulario de evidencias');
    console.log('  - Navegación accesible');
    
})();
