const galeriaMiniaturas = document.getElementById('galeria-miniaturas');
const visorPrincipal = document.getElementById('visor-principal');

const modal = document.getElementById('modal');
const imagenModal = document.getElementById('imagen-modal');
const btnCerrarModal = document.getElementById('btn-cerrar-modal');


/**
 * Función que se ejecuta cuando se hace clic en cualquier parte del contenedor de miniaturas.
 * Usa la delegación de eventos.
 * @param {Event} event - Objeto del evento.
 */

function mostrarImagenAmpliada(event) {
    if (event.target.classList.contains('miniatura')) {
        const miniaturaClickeada = event.target;
        const rutaImagenGrande = miniaturaClickeada.dataset.fullSrc; 
        visorPrincipal.src = rutaImagenGrande;
        mostrarModal(rutaImagenGrande);
    }
}

/**
 * Abre el modal y muestra la imagen ampliada.
 * @param {string} ruta - La URL de la imagen grande.
 */
function mostrarModal(ruta) {
    imagenModal.src = ruta;
    modal.classList.add('visible'); 
}


function cerrarModal() {
    modal.classList.remove('visible'); 
}



galeriaMiniaturas.addEventListener('click', mostrarImagenAmpliada);

btnCerrarModal.addEventListener('click', cerrarModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        cerrarModal();
    }
});