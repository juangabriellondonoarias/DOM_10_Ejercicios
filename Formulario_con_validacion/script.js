const formulario = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const password = document.getElementById('password');

const errorNombre = document.getElementById('error-nombre');
const errorCorreo = document.getElementById('error-correo');
const errorPassword = document.getElementById('error-password');
const mensajeExito = document.getElementById('mensaje-exito');

formulario.addEventListener('submit', function(evento) {
  evento.preventDefault();

  limpiarErrores();

  let valido = true;

  if (nombre.value.trim() === "") {
    mostrarError(nombre, errorNombre, "El nombre no puede estar vacío.");
    valido = false;
  } else {
    marcarValido(nombre);
  }

  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!patronCorreo.test(correo.value.trim())) {
    mostrarError(correo, errorCorreo, "Por favor, ingresa un correo válido.");
    valido = false;
  } else {
    marcarValido(correo);
  }

  if (password.value.length < 8) {
    mostrarError(password, errorPassword, "La contraseña debe tener al menos 8 caracteres.");
    valido = false;
  } else {
    marcarValido(password);
  }

  if (valido) {
    mensajeExito.classList.remove('oculto');
    formulario.reset();
    quitarEstilosInputs();
  }
});

function mostrarError(input, contenedorError, mensaje) {
  contenedorError.textContent = mensaje;
  input.classList.add('invalido');
}

function marcarValido(input) {
  input.classList.add('valido');
}

function limpiarErrores() {
  errorNombre.textContent = "";
  errorCorreo.textContent = "";
  errorPassword.textContent = "";
  mensajeExito.classList.add('oculto');
  quitarEstilosInputs();
}

function quitarEstilosInputs() {
  [nombre, correo, password].forEach(input => {
    input.classList.remove('valido', 'invalido');
  });
}
