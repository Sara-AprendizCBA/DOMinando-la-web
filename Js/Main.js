document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("manualidadForm");
  const filtro = document.getElementById("filtroDificultad");
  const container = document.getElementById("cardsContainer");

  renderManualidades();

  // Evento: submit (agregar)
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nueva = {
      nombre: document.getElementById("nombre").value.trim(),
      materiales: document.getElementById("materiales").value.trim(),
      dificultad: document.getElementById("dificultad").value,
      imagen: document.getElementById("imagen").value || "https://i.pinimg.com/564x/f9/5b/1a/f95b1a939c3db787c8b32a73b41b9b7a.jpg"
    };

    if (nueva.nombre && nueva.materiales) {
      manualidades.push(nueva);
      renderManualidades(filtro.value);
      form.reset();
      document.getElementById("nombre").focus();
    }
  });

  // Evento: cambio (filtrar)
  filtro.addEventListener("change", (e) => {
    renderManualidades(e.target.value);
  });

  // Delegación: eliminar tarjeta
  container.addEventListener("click", (e) => {
    if (e.target.classList.contains("eliminar")) {
      const index = e.target.closest("article").dataset.index;
      manualidades.splice(index, 1);
      renderManualidades(filtro.value);
    }
  });

  // Evento: teclado (Enter para enfocar formulario)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && document.activeElement === document.body) {
      document.getElementById("nombre").focus();
    }
  });
});
