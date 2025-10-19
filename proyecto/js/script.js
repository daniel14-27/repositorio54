const contenedor = document.getElementById("contenedor-flores");
let tiempoInicio = Date.now();
const DURACION = 60000; // 1 minuto en milisegundos

function crearFlor() {
  const flor = document.createElement("div");
  flor.classList.add("flor");

  // Posición aleatoria horizontal
  flor.style.left = Math.random() * window.innerWidth + "px";

  // Tamaño aleatorio
  const tamaño = 20 + Math.random() * 30;
  flor.style.width = tamaño + "px";
  flor.style.height = tamaño + "px";

  // Velocidad aleatoria
  const duracion = 8 + Math.random() * 5;
  flor.style.animationDuration = duracion + "s";

  contenedor.appendChild(flor);

  // No eliminar flor despues de la animacion
  setTimeout(() => {
    flor.remove();
  }, duracion * 10000);
}

function animarFlores() {
  const ahora = Date.now();
  if (ahora - tiempoInicio < DURACION) {
    crearFlor();
  setTimeout(animarFlores, 300); // Crear una nueva flor cada 3000ms
  }
}

animarFlores();