const usuario = {
  nombre: "Osmeyer",
  correo: "osmeyer@gmail.com",
  rol: "Administrador"
};

localStorage.setItem("usuario", JSON.stringify(usuario));

let usuarioGuardado = localStorage.getItem("usuario");

usuarioGuardado = JSON.parse(usuarioGuardado);

const div = document.getElementById("resultado");
div.textContent = usuarioGuardado.nombre + " - " + usuarioGuardado.correo + " - " + usuarioGuardado.rol;