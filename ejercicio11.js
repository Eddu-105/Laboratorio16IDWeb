const form = document.querySelector("#formUsuario");
const inputNombre = document.querySelector("#nombre");
const inputEdad = document.querySelector("#edad");
const tbody = document.querySelector("#tbodyUsuarios");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!inputNombre.value.trim() || !inputEdad.value.trim()) return;

  const editIndex = form.dataset.editIndex;

  if (editIndex) {
    const fila = tbody.querySelector(`tr[data-index="${editIndex}"]`);
    fila.children[0].textContent = inputNombre.value;
    fila.children[1].textContent = inputEdad.value;
    delete form.dataset.editIndex;
  } else {
    const fila = document.createElement("tr");
    fila.dataset.index = tbody.children.length; 

    const tdNombre = document.createElement("td");
    tdNombre.textContent = inputNombre.value;

    const tdEdad = document.createElement("td");
    tdEdad.textContent = inputEdad.value;

    const tdAcciones = document.createElement("td");
    tdAcciones.innerHTML = `
      <button class="editar">Editar</button>
      <button class="eliminar">Eliminar</button>
    `;

    fila.appendChild(tdNombre);
    fila.appendChild(tdEdad);
    fila.appendChild(tdAcciones);

    tbody.appendChild(fila);
  }

  form.reset();
});

tbody.addEventListener("click", function (event) {
  const btn = event.target;
  if (!btn.matches("button")) return;

  const fila = btn.closest("tr");

  if (btn.classList.contains("eliminar")) {
    fila.remove();
  }

  if (btn.classList.contains("editar")) {
    inputNombre.value = fila.children[0].textContent;
    inputEdad.value = fila.children[1].textContent;
    form.dataset.editIndex = fila.dataset.index;
  }
});