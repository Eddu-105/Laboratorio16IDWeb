let jsonLibros = `
[
  { "titulo": "Cien Años de Soledad", "autor": "Gabriel García Márquez" },
  { "titulo": "Don Quijote de la Mancha", "autor": "Miguel de Cervantes" },
  { "titulo": "El Principito", "autor": "Antoine de Saint-Exupéry" }
]
`;

let libros = JSON.parse(jsonLibros);

const tbody = document.getElementById("tbodyLibros");

libros.forEach(libro => {
  const tr = document.createElement("tr");

  const tdTitulo = document.createElement("td");
  tdTitulo.textContent = libro.titulo;

  const tdAutor = document.createElement("td");
  tdAutor.textContent = libro.autor;

  tr.appendChild(tdTitulo);
  tr.appendChild(tdAutor);

  tbody.appendChild(tr);
});