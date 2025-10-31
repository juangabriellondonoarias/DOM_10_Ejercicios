const preguntas = [
  {
    texto: "¿Qué lenguaje se ejecuta en el navegador?",
    opciones: ["Python", "Java", "JavaScript", "C++"],
    correcta: 2
  },
  {
    texto: "¿Cuál es la etiqueta HTML para un enlace?",
    opciones: ["<link>", "<a>", "<href>", "<p>"],
    correcta: 1
  },
  {
    texto: "¿Qué método muestra mensajes en consola?",
    opciones: ["log()", "print()", "console.log()", "alert()"],
    correcta: 2
  },
  {
    texto: "¿Cuál es la extensión de archivos JavaScript?",
    opciones: [".java", ".js", ".jsx", ".script"],
    correcta: 1
  }
];

const preguntaTexto = document.getElementById("pregunta-texto");
const opcionesDiv = document.getElementById("opciones");
const numeroPregunta = document.getElementById("numero-pregunta");
const totalPreguntas = document.getElementById("total-preguntas");
const puntajeTexto = document.getElementById("puntaje");
const barraProgreso = document.getElementById("progreso");

const btnSiguiente = document.getElementById("btn-siguiente");
const resultadoDiv = document.getElementById("resultado");
const quizDiv = document.getElementById("quiz");
const puntajeFinal = document.getElementById("puntaje-final");
const btnReiniciar = document.getElementById("btn-reiniciar");

let indicePregunta = 0;
let puntaje = 0;
totalPreguntas.textContent = preguntas.length;

function mostrarPregunta() {
  const actual = preguntas[indicePregunta];
  preguntaTexto.textContent = actual.texto;
  opcionesDiv.innerHTML = "";

  actual.opciones.forEach((opcion, i) => {
    const boton = document.createElement("button");
    boton.textContent = opcion;
    boton.addEventListener("click", () => verificarRespuesta(i));
    opcionesDiv.appendChild(boton);
  });

  numeroPregunta.textContent = indicePregunta + 1;
  puntajeTexto.textContent = puntaje;
  actualizarProgreso();
}

function verificarRespuesta(indiceSeleccionado) {
  const botones = opcionesDiv.querySelectorAll("button");
  const actual = preguntas[indicePregunta];

  botones.forEach((btn, i) => {
    if (i === actual.correcta) btn.classList.add("correcta");
    else if (i === indiceSeleccionado) btn.classList.add("incorrecta");
    btn.disabled = true;
  });

  if (indiceSeleccionado === actual.correcta) {
    puntaje++;
    puntajeTexto.textContent = puntaje;
  }
}

btnSiguiente.addEventListener("click", () => {
  indicePregunta++;

  if (indicePregunta < preguntas.length) {
    mostrarPregunta();
  } else {
    mostrarResultado();
  }
});

function mostrarResultado() {
  quizDiv.classList.add("oculto");
  resultadoDiv.classList.remove("oculto");
  puntajeFinal.textContent = `${puntaje} / ${preguntas.length}`;
}

btnReiniciar.addEventListener("click", () => {
  indicePregunta = 0;
  puntaje = 0;
  quizDiv.classList.remove("oculto");
  resultadoDiv.classList.add("oculto");
  mostrarPregunta();
});

function actualizarProgreso() {
  const progreso = ((indicePregunta) / preguntas.length) * 100;
  barraProgreso.style.width = `${progreso}%`;
}

mostrarPregunta();
