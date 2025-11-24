const productos = [
  { nombre: "Laptop", precio: 3500 },
  { nombre: "Mouse", precio: 80 },
  { nombre: "Teclado", precio: 120 }
];

let json = JSON.stringify(productos);

let productosObjeto = JSON.parse(json);

const ul = document.getElementById("listaProductos");

productosObjeto.forEach(prod => {
  const li = document.createElement("li");
  li.textContent = prod.nombre;
  ul.appendChild(li);
});