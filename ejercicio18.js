function guardar() {
    const nombre = document.getElementById("inputNombre").value;

    const usuario = {
        nombre: nombre
    };

    const jsonUsuario = JSON.stringify(usuario);

    console.log(jsonUsuario);
}