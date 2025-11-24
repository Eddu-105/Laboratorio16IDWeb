let cambiado = false;

function alternarTexto() {
    const parrafo = document.getElementById("parrafo");
    if (cambiado) {
        parrafo.textContent = "Texto original";
    } else {
        parrafo.textContent = "Texto cambiado";
    }
    cambiado = !cambiado;
}