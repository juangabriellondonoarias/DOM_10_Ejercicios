const entrada = document.getElementById('entradaDeTexto');
const resultado = document.getElementById('resultadoDelTexto');

entrada.addEventListener('input', () => {
  const texto = entrada.value;
  let textoMagico = '';

  for (let char of texto) {
    if (/[aeiouáéíóú]/i.test(char)) {
      textoMagico += char.toUpperCase();
    } else if (/[0-9]/.test(char)) {
      textoMagico += `<span class="azul">${char}</span>`;
    } else {
      textoMagico += char.toLowerCase();
    }
  }

  resultado.innerHTML = textoMagico;

  resultado.style.animation = 'none';
  resultado.offsetHeight;
  resultado.style.animation = 'aparecer 0.5s ease';
});
