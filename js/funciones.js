// Cierra la imagen
function cerrarImagen() {
  const imagen = document.getElementById('imagen-flotante');
  if (imagen) {
    imagen.style.display = 'none';
  }
}

// Mostrar el mensaje
const btnLengua = document.getElementById("btnLengua");
const globo = document.getElementById("globoMensaje");
const cerrar = document.getElementById("cerrarGlobo");

btnLengua.addEventListener("click", () => {
  globo.style.display = "block";
});

cerrar.addEventListener("click", () => {
  globo.style.display = "none";
});

