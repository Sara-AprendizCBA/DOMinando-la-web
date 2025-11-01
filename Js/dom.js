// Renderizar tarjetas con delegación
function renderManualidades(filtro = "Todas") {
  const container = document.getElementById("cardsContainer");
  container.innerHTML = "";

  manualidades
    .filter(item => filtro === "Todas" || item.dificultad === filtro)
    .forEach((item, index) => {
      const col = document.createElement("div");
      col.className = "col-sm-6 col-md-4 col-lg-3 fade-in";

      col.innerHTML = `
        <article class="card h-100 p-2 text-center" data-index="${index}">
          <img src="${item.imagen}" alt="${item.nombre}" class="card-img-top">
          <div class="card-body">
            <h5 class="card-title fw-bold">${item.nombre}</h5>
            <p class="card-text small text-secondary">${item.materiales}</p>
            <span class="badge bg-primary-custom mb-2">${item.dificultad}</span>
            <br>
            <button class="btn btn-sm btn-danger eliminar">Eliminar</button>
          </div>
        </article>
      `;
      container.appendChild(col);
    });
}
