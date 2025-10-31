const hora = document.getElementById('mostarHora');

function actualizarReloj() {
    const ahora = new Date(); 
    let horas = ahora.getHours();
    let minutos = ahora.getMinutes();
    let segundos = ahora.getSeconds();

    if (horas < 10) horas = "0" + horas;
    if (minutos < 10) minutos = "0" + minutos;
    if (segundos < 10) segundos = "0" + segundos;

    mostarHora.textContent = `${horas}:${minutos}:${segundos}`;

    if (ahora.getHours() >= 6 && ahora.getHours() < 12) {
    mostarHora.style.color = "orange";
    mostarHora.style.backgroundColor = "#fff3cd";
    } else if (ahora.getHours() >= 12 && ahora.getHours() < 18) {
    mostarHora.style.color = "green";
    mostarHora.style.backgroundColor = "#8dd5ffff";
    } else {
    mostarHora.style.color = "white";
    mostarHora.style.backgroundColor = "#333";
    }
}

setInterval(actualizarReloj, 1000);

actualizarReloj();
