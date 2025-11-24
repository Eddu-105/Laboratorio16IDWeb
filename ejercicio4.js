let valor = 0;

function sumar() {
    valor++;
    actualizar();
}

function restar() {
    if (valor > 0) {
        valor--;
        actualizar();
    } else {
        document.getElementById("mensaje").textContent = 
        "El contador no puede ser menor que 0";
    }
}

function actualizar() {
    document.getElementById("contador").textContent = valor;
    document.getElementById("mensaje").textContent = "";
}