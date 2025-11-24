function agregar() {
    const input = document.getElementById("texto");
    const textoIngresado = input.value.trim();

    if (textoIngresado === "") {
        alert("Por favor, ingresa un texto válido.");
        return;
    }

    const nuevoItem = document.createElement("li");
    nuevoItem.textContent = textoIngresado;

    document.getElementById("lista").appendChild(nuevoItem);

    input.value = ""; 
    input.focus();    
}

function eliminar() {
    const lista = document.getElementById("lista");
    if (lista.lastChild) {
        lista.removeChild(lista.lastChild);
    } else {
        alert("No hay elementos para eliminar.");
    }
}