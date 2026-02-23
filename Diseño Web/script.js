// ============================================
// MENÚ MOBILE
// ============================================
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('mobile-active');
    
    // Prevenir scroll del body cuando el menú está abierto
    if (nav.classList.contains('mobile-active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // Cerrar menú al hacer clic en un enlace
  const navLinks = nav.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      nav.classList.remove('mobile-active');
      document.body.style.overflow = '';
    });
  });

  // Cerrar menú al redimensionar la ventana
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      menuToggle.classList.remove('active');
      nav.classList.remove('mobile-active');
      document.body.style.overflow = '';
    }
  });
}

// ============================================
// SCROLL SUAVE PARA ANCLAS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Si es solo # o no es un ancla válido, no hacer nada
    if (href === '#' || !href) {
      return;
    }

    const target = document.querySelector(href);
    
    if (target) {
      e.preventDefault();
      
      // Calcular posición considerando el header fijo
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// FAQ - ACORDEÓN DESPLEGABLE
// ============================================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    const faqAnswer = faqItem.querySelector('.faq-answer');
    const isExpanded = question.getAttribute('aria-expanded') === 'true';

    // Cerrar todas las otras preguntas (opcional - puede comentarse si se quiere que todas se mantengan abiertas)
    faqQuestions.forEach(otherQuestion => {
      if (otherQuestion !== question) {
        const otherFaqItem = otherQuestion.parentElement;
        const otherFaqAnswer = otherFaqItem.querySelector('.faq-answer');
        otherQuestion.setAttribute('aria-expanded', 'false');
        otherFaqAnswer.classList.remove('active');
      }
    });

    // Toggle de la pregunta actual
    if (isExpanded) {
      question.setAttribute('aria-expanded', 'false');
      faqAnswer.classList.remove('active');
    } else {
      question.setAttribute('aria-expanded', 'true');
      faqAnswer.classList.add('active');
    }
  });
});

// ============================================
// HEADER CON SCROLL - Efecto de sombra
// ============================================
const header = document.querySelector('.header');

if (header) {
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
  });
}

// ============================================
// ANIMACIONES AL HACER SCROLL (Intersection Observer)
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observar tarjetas y secciones
const animateElements = document.querySelectorAll('.card, .zone-card, .faq-item');

animateElements.forEach((el, index) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
  observer.observe(el);
});

// ============================================
// CERRAR MENÚ AL HACER CLIC FUERA
// ============================================
document.addEventListener('click', (e) => {
  if (nav && nav.classList.contains('mobile-active')) {
    if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
      menuToggle.classList.remove('active');
      nav.classList.remove('mobile-active');
      document.body.style.overflow = '';
    }
  }
});

// ============================================
// PREVENIR COMPORTAMIENTO POR DEFECTO EN BOTONES
// ============================================
document.querySelectorAll('.faq-question, .menu-toggle').forEach(button => {
  button.addEventListener('click', (e) => {
    // No necesitamos prevenir el default ya que son botones
    // pero asegurémonos de que no haya comportamientos no deseados
  });
});

// ============================================
// BOTÓN VOLVER ARRIBA (SCROLL TO TOP)
// ============================================
const scrollToTopBtn = document.getElementById('scrollToTop');

if (scrollToTopBtn) {
  // Función para mostrar/ocultar el botón según el scroll
  function toggleScrollToTop() {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  }

  // Escuchar el evento scroll
  window.addEventListener('scroll', toggleScrollToTop);

  // Función para hacer scroll suave al inicio
  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Verificar posición inicial al cargar la página
  toggleScrollToTop();
}



