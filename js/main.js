/* ============================================================
   INTERACTIVIDAD FASE 1 — IMEDISA × AVELION
============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  loadContextData();

  const validateBtn = document.getElementById("validateBtn");
  const guideSection = document.getElementById("guia");

  validateBtn.addEventListener("click", () => {
    guideSection.classList.toggle("hidden");
    validateBtn.textContent = guideSection.classList.contains("hidden")
      ? "Validar información"
      : "Continuar con la guía";
  });
});

/**
 * Carga ficha técnica desde /data/context.json
 */
async function loadContextData() {
  try {
    const response = await fetch("data/context.json");
    const data = await response.json();
    const contextContainer = document.getElementById("context-data");

    contextContainer.innerHTML = data.sections
      .map(
        (section) => `
        <div class="context-item">
          <h3>${section.title}</h3>
          <p>${section.description}</p>
        </div>`
      )
      .join("");
  } catch (error) {
    console.error("Error al cargar la ficha de contexto:", error);
  }
}
