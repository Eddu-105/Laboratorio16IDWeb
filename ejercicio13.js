let cadena = '{"nombre":"Osmeyer","edad":25}';

let obj = JSON.parse(cadena);

let pruebaJSON = document.getElementById("pruebaJSON");

pruebaJSON.textContent = obj.nombre;