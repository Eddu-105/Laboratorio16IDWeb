function validar() {
    const nombre = document.getElementById("inputNombre");
    const correo = document.getElementById("inputCorreo");

    if(nombre.value.trim() === "") {
  
        let span = document.createElement("span");
        span.textContent = "El nombre es obligatorio";
        span.style.color = "red";
        span.classList.add("error");
        nombre.insertAdjacentElement("afterend", span);
    }

    if(correo.value.trim() === "") {
  
        let span = document.createElement("span");
        span.textContent = "El correo es obligatorio";
        span.style.color = "red";
        span.classList.add("error");
        correo.insertAdjacentElement("afterend", span);
    }
}