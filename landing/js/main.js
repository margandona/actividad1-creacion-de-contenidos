/**
 * MAIN.JS - Landing Page Interactivity
 * Funcionalidades:
 * - Tabs para cambiar entre Edpuzzle y YouTube+Quiz
 * - Modo Quiz con preguntas temporizadas
 * - Accordion FAQ accesible
 * - Checklist de actividad
 */

// ============================================================================
// TABS FUNCTIONALITY
// ============================================================================

/**
 * Maneja el cambio de tabs para seleccionar plataforma de video
 */
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('aria-controls');

            // Desactivar todos los botones y paneles
            tabButtons.forEach((btn) => {
                btn.setAttribute('aria-selected', 'false');
                btn.classList.remove('tab-button--active');
            });

            tabPanels.forEach((panel) => {
                panel.classList.remove('tab-panel--active');
                panel.setAttribute('hidden', '');
            });

            // Activar el tab seleccionado
            button.setAttribute('aria-selected', 'true');
            button.classList.add('tab-button--active');

            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('tab-panel--active');
                targetPanel.removeAttribute('hidden');
            }
        });

        // Soporte para navegación por teclado (flecha izquierda/derecha)
        button.addEventListener('keydown', (e) => {
            const allButtons = Array.from(tabButtons);
            const currentIndex = allButtons.indexOf(button);
            let targetButton = null;

            if (e.key === 'ArrowLeft') {
                targetButton = allButtons[currentIndex - 1] || allButtons[allButtons.length - 1];
                e.preventDefault();
            } else if (e.key === 'ArrowRight') {
                targetButton = allButtons[currentIndex + 1] || allButtons[0];
                e.preventDefault();
            }

            if (targetButton) {
                targetButton.click();
                targetButton.focus();
            }
        });
    });
}

// ============================================================================
// QUIZ MODE FUNCTIONALITY
// ============================================================================

let quizState = {
    isRunning: false,
    currentTime: 0,
    timerInterval: null,
    answers: {
        1: null,
        2: null,
    },
    correctAnswers: {
        1: true,  // "La iteración del prompt mejora..." = Verdadero
        2: false, // "La IA reemplaza..." = Falso
    },
};

/**
 * Inicia el modo quiz con temporizador
 */
function startQuiz() {
    if (quizState.isRunning) return;

    quizState.isRunning = true;
    quizState.currentTime = 0;
    quizState.answers = { 1: null, 2: null };

    const startBtn = document.getElementById('quiz-start-btn');
    const timerDisplay = document.getElementById('quiz-timer');

    startBtn.disabled = true;
    startBtn.textContent = '▶ Quiz en curso...';
    timerDisplay.style.display = 'block';

    // Temporizador cada segundo
    quizState.timerInterval = setInterval(() => {
        quizState.currentTime++;
        updateTimerDisplay();

        // Mostrar pregunta 1 a los 2 segundos
        if (quizState.currentTime === 2) {
            showQuizQuestion(1);
        }

        // Mostrar pregunta 2 a los 4 segundos
        if (quizState.currentTime === 4) {
            showQuizQuestion(2);
        }

        // Finalizar quiz a los 10 segundos (o cuando todas estén respondidas)
        if (quizState.currentTime >= 10) {
            endQuiz();
        }
    }, 1000);
}

/**
 * Actualiza la visualización del temporizador
 */
function updateTimerDisplay() {
    const minutes = Math.floor(quizState.currentTime / 60);
    const seconds = quizState.currentTime % 60;
    const display = document.getElementById('timer-display');
    display.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Muestra una pregunta del quiz
 */
function showQuizQuestion(questionNumber) {
    const overlay = document.getElementById(`quiz-overlay-${questionNumber}`);
    if (overlay && !overlay.style.display || overlay.style.display !== 'block') {
        overlay.style.display = 'flex';
        // Enfocar el primer botón de respuesta para accesibilidad
        const firstOption = overlay.querySelector('.quiz-option');
        if (firstOption) {
            firstOption.focus();
        }
    }
}

/**
 * Cierra una pregunta del quiz
 */
function closeQuizQuestion(questionNumber) {
    const overlay = document.getElementById(`quiz-overlay-${questionNumber}`);
    const feedback = document.getElementById(`quiz-feedback-${questionNumber}`);
    
    if (overlay) {
        overlay.style.display = 'none';
        feedback.style.display = 'none';
    }
}

/**
 * Registra la respuesta del usuario
 */
function answerQuiz(questionNumber, userAnswer) {
    quizState.answers[questionNumber] = userAnswer;
    const correctAnswer = quizState.correctAnswers[questionNumber];
    const isCorrect = userAnswer === correctAnswer;

    const feedback = document.getElementById(`quiz-feedback-${questionNumber}`);
    const overlay = document.getElementById(`quiz-overlay-${questionNumber}`);

    // Mostrar feedback
    feedback.style.display = 'block';
    feedback.classList.add(isCorrect ? 'correct' : 'incorrect');
    feedback.innerHTML = isCorrect
        ? '<span>✓ ¡Correcto!</span>'
        : '<span>✗ Incorrecto. La respuesta correcta es: ' +
          (correctAnswer ? 'Verdadero' : 'Falso') + '</span>';

    // Desactivar botones después de responder
    const options = overlay.querySelectorAll('.quiz-option');
    options.forEach((btn) => {
        btn.disabled = true;
        btn.style.opacity = '0.5';
        btn.style.cursor = 'not-allowed';
    });

    // Agregar botón cerrar si no existe
    const feedbackContainer = overlay.querySelector('.quiz-feedback');
    const existingCloseBtn = feedbackContainer.parentElement.querySelector('.quiz-close-btn');
    
    if (!existingCloseBtn) {
        const closeBtn = document.createElement('button');
        closeBtn.className = 'btn btn--primary quiz-close-btn';
        closeBtn.textContent = '✓ Cerrar';
        closeBtn.onclick = () => closeQuizQuestion(questionNumber);
        feedbackContainer.after(closeBtn);
    }
}

/**
 * Finaliza el quiz
 */
function endQuiz() {
    clearInterval(quizState.timerInterval);
    quizState.isRunning = false;

    const startBtn = document.getElementById('quiz-start-btn');
    const timerDisplay = document.getElementById('quiz-timer');

    startBtn.disabled = false;
    startBtn.textContent = '🎯 Iniciar Modo Quiz';
    timerDisplay.style.display = 'none';

    // Cerrar overlays abiertos
    closeQuizQuestion(1);
    closeQuizQuestion(2);

    // Mostrar resumen (opcional)
    const correctCount = Object.values(quizState.answers).filter(
        (ans, idx) => ans === quizState.correctAnswers[idx + 1]
    ).length;

    console.log(`Quiz finalizado. Respuestas correctas: ${correctCount}/2`);
}

// ============================================================================
// ACCORDION FUNCTIONALITY
// ============================================================================

/**
 * Inicializa el comportamiento del acordeón
 */
function initAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach((item) => {
        const details = item;
        const summary = item.querySelector('.accordion-trigger');

        details.addEventListener('toggle', () => {
            // Aquí puedes agregar lógica adicional si es necesaria
            // Los detalles/summary son nativos y funcionan automáticamente
        });

        // Accesibilidad: mejorar navegación por teclado
        summary.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                details.open = !details.open;
            }
        });
    });
}

// ============================================================================
// CHECKLIST FUNCTIONALITY
// ============================================================================

/**
 * Inicializa el checklist de actividades
 */
function initChecklist() {
    const checkboxes = document.querySelectorAll('.step__checkbox');

    checkboxes.forEach((checkbox) => {
        // No necesitamos persistencia según los requisitos,
        // pero podemos agregar listeners para UX mejorada
        checkbox.addEventListener('change', () => {
            // Feedback visual ya manejado por CSS
            console.log(`Paso marcado: ${checkbox.id}`);
        });
    });
}

// ============================================================================
// INICIALIZACIÓN GENERAL
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar todas las funcionalidades
    initTabs();
    initAccordion();
    initChecklist();
    initEvidenceForm();
    initSatisfaction();

    // Adjuntar event listener al botón de inicio del quiz
    const quizStartBtn = document.getElementById('quiz-start-btn');
    if (quizStartBtn) {
        quizStartBtn.addEventListener('click', startQuiz);
    }

    // Sugerencia: Opcionalmente, pausar el quiz cuando cambia de tab
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (quizState.isRunning) {
                endQuiz();
            }
        });
    });

    console.log('✓ Landing page inicializada correctamente');
});

// ============================================================================
// FUNCIONES AUXILIARES
// ============================================================================

/**
 * Scroll suave a sección (ya usado en los botones del header)
 */
function smoothScroll(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================================================
// EVIDENCE FORM FUNCTIONALITY
// ============================================================================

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

        // Deshabilitar el botón y cambiar texto
        const submitBtn = evidenceForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = '✓ Reflexión Enviada';

        // Guardar en localStorage (local only, no servidor)
        const evidence = {
            reflection: reflection,
            link: document.getElementById('link-input').value.trim(),
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('evidence_' + Date.now(), JSON.stringify(evidence));

        console.log('Reflexión guardada:', evidence);

        // Opcionalmente, limpiar el formulario después de 2 segundos
        setTimeout(() => {
            // Mantener el mensaje visible
        }, 2000);
    });
}

// ============================================================================
// SATISFACTION FUNCTIONALITY
// ============================================================================

/**
 * Inicializa la sección de satisfacción (caritas)
 */
function initSatisfaction() {
    const satisfactionEmojis = document.querySelectorAll('.satisfaction-emoji');
    const satisfactionMessage = document.getElementById('satisfaction-message');
    const messageText = document.getElementById('message-text');

    const satisfactionMessages = {
        1: '😞 Entendemos que hubo dificultades. Tu feedback nos ayuda a mejorar. ¡Gracias por compartir tu opinión!',
        2: '😐 Hay cosas que podemos mejorar. ¡Apreciamos tu honestidad!',
        3: '🙂 Nos alegra que te haya parecido aceptable. Seguiremos mejorando.',
        4: '😊 ¡Me alegra que te haya gustado! Tu satisfacción es importante para nosotros.',
        5: '😄 ¡Excelente! Nos encanta que te haya parecido muy satisfactorio. ¡Gracias por tu participación!'
    };

    satisfactionEmojis.forEach((emoji) => {
        emoji.addEventListener('click', () => {
            // Remover clase 'selected' de todos
            satisfactionEmojis.forEach((e) => {
                e.classList.remove('selected');
            });

            // Agregar clase 'selected' al clickeado
            emoji.classList.add('selected');

            // Mostrar mensaje
            const value = emoji.dataset.value;
            messageText.textContent = satisfactionMessages[value];
            satisfactionMessage.style.display = 'flex';

            // Guardar en localStorage
            localStorage.setItem('satisfaction_' + Date.now(), JSON.stringify({
                value: value,
                timestamp: new Date().toISOString()
            }));

            console.log('Satisfacción registrada:', value);
        });

        // Accesibilidad: Soporte para teclas
        emoji.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                emoji.click();
            }
        });
    });
}
