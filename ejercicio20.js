window.onload = function() {
  mostrarPerfil();
};

function guardarPerfil(event) {
  event.preventDefault(); 

  const perfil = {
    nombre: document.getElementById("nombre").value,
    edad: document.getElementById("edad").value,
    pais: document.getElementById("pais").value
  };

  localStorage.setItem("perfil", JSON.stringify(perfil));

  mostrarPerfil();
}

function mostrarPerfil() {
  const div = document.getElementById("perfil");
  const datos = localStorage.getItem("perfil");

  if (datos) {
    const perfil = JSON.parse(datos);
    div.innerHTML = `
      <p><strong>Nombre:</strong> ${perfil.nombre}</p>
      <p><strong>Edad:</strong> ${perfil.edad}</p>
      <p><strong>País:</strong> ${perfil.pais}</p>
    `;
  } else {
    div.textContent = "No hay perfil guardado.";
  }
}