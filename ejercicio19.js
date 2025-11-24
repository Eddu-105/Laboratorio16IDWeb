let jsonTareas = `
[
  { "titulo": "Comprar pan", "completada": true },
  { "titulo": "Estudiar JavaScript", "completada": false },
  { "titulo": "Hacer ejercicio", "completada": true }
]
`;

let tareas = JSON.parse(jsonTareas);

const ul = document.getElementById("listaTareas");

tareas.forEach(t => {
  const li = document.createElement("li");
  li.textContent = t.titulo;

  if (t.completada) {
    li.style.color = "green";
  } else {
    li.style.color = "red";
  }

  ul.appendChild(li);
});