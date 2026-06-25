/* ==========================================
   GRUPO AUTOMATIC - JAVASCRIPT INTERACTIVO
   =========================================== */

// ==========================================
// MENÚ MÓVIL
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
	const menuToggle = document.getElementById('menuToggle');
    const navbarMenu = document.getElementById('navbarMenu');
	
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navbarMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = navbarMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarMenu.classList.remove('active');
                // Remover active de todos y agregar al actual
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    // Manejar dropdowns en móvil
    const dropdownItems = document.querySelectorAll('.dropdown');
    dropdownItems.forEach(item => {
        const link = item.querySelector('a');
        link.addEventListener('click', function(e) {
            if (window.innerWidth < 768) {
                e.preventDefault();
                item.classList.toggle('active');
            }
        });
    });

    handleContactForm();
    handleNewsletterForm();
});

// ==========================================
// FORMULARIO DE CONTACTO
// ==========================================

function handleContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
    
    	// ✅ Validar reCAPTCHA
        if (typeof grecaptcha === 'undefined') {
            alert('El reCAPTCHA no ha cargado. Recarga la página.');
            return;
        }
        const recaptchaResponse = grecaptcha.getResponse();
        if (recaptchaResponse.length === 0) {
            alert('Por favor, confirma que no eres un robot.');
            return;
        }

        // Obtener datos del formulario
        const formData = {
            name: document.getElementById('name').value,
            empresa: document.getElementById('empresa').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value,
            servicio: document.getElementById('servicio').value,
            mensaje: document.getElementById('mensaje').value,
            timestamp: new Date().toLocaleString('es-CO')
        };

        // Mostrar mensaje de carga
        const formMessage = document.getElementById('formMessage');
        formMessage.style.display = 'block';
        formMessage.className = 'form-message';
        formMessage.textContent = 'Enviando tu solicitud...';

        try {
            // Aquí se implementaría la envío a un servidor
            // Por ahora, simulamos el envío
            const response = await fetch('/php/contacto.php', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
});

const result = await response.json();

if (!result.success) {
    throw new Error('Error servidor');
}

            // Mostrar éxito
            formMessage.className = 'form-message success';
            formMessage.textContent = '✓ ¡Solicitud enviada exitosamente! Nos pondremos en contacto pronto.';
            
            // Limpiar formulario
            form.reset();
        	grecaptcha.reset();

            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);

        } catch (error) {
            formMessage.className = 'form-message error';
            formMessage.textContent = '✗ Error al enviar. Intenta de nuevo o contacta directamente.';
        }
    });
}

// Simulación de envío de formulario
function simulateFormSubmission(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Datos del formulario:', data);
            // En producción, aquí se enviaría a un servidor
            resolve();
        }, 1500);
    });
}

// ==========================================
// FORMULARIO DE NEWSLETTER
// ==========================================

function handleNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = form.querySelector('input[type="email"]').value;
        const button = form.querySelector('button');
        const originalText = button.textContent;

        // Cambiar estado del botón
        button.textContent = 'Suscribiendo...';
        button.disabled = true;

        // Simular envío
        setTimeout(() => {
            button.textContent = '✓ ¡Gracias por suscribirse!';
            button.style.backgroundColor = '#10b981';

            setTimeout(() => {
                form.reset();
                button.textContent = originalText;
                button.disabled = false;
                button.style.backgroundColor = '';
            }, 2000);
        }, 1000);
    });
}

// ==========================================
// SCROLL SUAVE Y NAVBAR ACTIVA
// ==========================================

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.navbar-menu a');
    
    // Agregar sombra al navbar cuando se hace scroll
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }

    // Actualizar link activo basado en scroll
    updateActiveLink();
});

function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-menu a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// ==========================================
// ANIMACIONES AL ENTRAR EN VISTA
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-in-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.service-card, .why-card, .blog-card, .team-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
});

// Agregar animación CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// VALIDACIÓN DE FORMULARIOS
// ==========================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]{10,}$/;
    return re.test(phone);
}

// Validación en tiempo real para email
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = '#ef4444';
            } else {
                this.style.borderColor = '#e2e8f0';
            }
        });
    }

    const phoneInput = document.getElementById('telefono');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                this.style.borderColor = '#ef4444';
            } else {
                this.style.borderColor = '#e2e8f0';
            }
        });
    }
});

// ==========================================
// SCROLL SUAVE PARA ENLACES INTERNOS
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// CONTADOR DE ESTADÍSTICAS (si existen)
// ==========================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ==========================================
// LAZY LOADING DE IMÁGENES
// ==========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// UTILIDADES
// ==========================================

// Función para obtener parámetros de URL
function getURLParameter(name) {
    return decodeURIComponent((new RegExp('[?|&]' + name + '=' + '([^&;]+?)(&|#|;|$)').exec(location.search) || [, ""])[1].replace(/\+/g, '%20'));
}

// Función para copiar al portapapeles
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('¡Copiado al portapapeles!');
    }).catch(err => {
        console.error('Error al copiar:', err);
    });
}

// Logging para debugging
console.log('%cGrupo Automatic', 'color: #1e3a8a; font-size: 20px; font-weight: bold;');
console.log('%cSitio web profesional de soluciones tecnológicas', 'color: #8b5cf6;');
