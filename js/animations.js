/* =======================================================
   animations.js — Microanimaciones y efectos IA
   Fase 1 IMEDISA × Avelion
======================================================= */

// Activación global de las animaciones
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  const elements = document.querySelectorAll(".bloque, .ficha, .objetivos, .valores");
  elements.forEach(el => observer.observe(el));
}

// Animación de entrada inicial (fade-in suave)
window.addEventListener("load", () => {
  const hero = document.querySelector(".section-hero");
  if (hero) {
    hero.classList.add("fade-in");
  }

  // Efecto de parpadeo del logo de Avelion
  const logo = document.querySelector(".logo-avelion");
  if (logo) {
    logo.animate(
      [
        { opacity: 0.6 },
        { opacity: 1 },
        { opacity: 0.6 }
      ],
      {
        duration: 4000,
        iterations: Infinity,
        easing: "ease-in-out"
      }
    );
  }
});
