const objeto = document.getElementById("objeto");
const puntajeTexto = document.getElementById("puntaje");
const tiempoTexto = document.getElementById("tiempo");
const botonInicio = document.getElementById("btnInicio");
const campo = document.getElementById("campo");

let puntaje = 0;
let tiempo = 30;
let intervaloTiempo;
let intervaloMovimiento;

function moverObjeto() {
  const campoRect = campo.getBoundingClientRect();
  const x = Math.random() * (campoRect.width - 60);
  const y = Math.random() * (campoRect.height - 60);
  objeto.style.left = `${x}px`;
  objeto.style.top = `${y}px`;
}

objeto.addEventListener("click", () => {
  puntaje++;
  puntajeTexto.textContent = puntaje;
  moverObjeto();
  objeto.style.backgroundColor = getRandomColor(); // cambia de color aleatoriamente
});

function getRandomColor() {
  const letras = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letras[Math.floor(Math.random() * 16)];
  }
  return color;
}

function iniciarJuego() {
  puntaje = 0;
  tiempo = 30;
  puntajeTexto.textContent = puntaje;
  tiempoTexto.textContent = tiempo;

  objeto.style.display = "block";
  moverObjeto();
  intervaloMovimiento = setInterval(moverObjeto, 800);

  intervaloTiempo = setInterval(() => {
    tiempo--;
    tiempoTexto.textContent = tiempo;

    if (tiempo <= 0) {
      finalizarJuego();
    }
  }, 1000);

  botonInicio.disabled = true;
}

function finalizarJuego() {
  clearInterval(intervaloTiempo);
  clearInterval(intervaloMovimiento);
  objeto.style.display = "none";
  botonInicio.disabled = false;
  alert(`Tiempo terminado, Tu puntaje final es: ${puntaje}`);
}

botonInicio.addEventListener("click", iniciarJuego);
