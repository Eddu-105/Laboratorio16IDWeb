function generarTabla() {
    const productos = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 80 }
    ];

  let html = "<table border='1'>";
  html += "<tr><th>Nombre</th><th>Precio</th></tr>";

  productos.forEach(p => {
    html += `<tr><td>${p.nombre}</td><td>${p.precio}</td></tr>`;
  });

  html += "</table>";

  document.getElementById("contenedorTabla").innerHTML = html;
}