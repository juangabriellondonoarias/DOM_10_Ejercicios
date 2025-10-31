const input = document.getElementById('input');
const botonAgregar = document.getElementById('btnAgregar');
const lista = document.getElementById('texto'); 
const parrafo = document.getElementById('cadenaVacia');

function actualizarEstadoYGuardar() {
    const tareasArray = Array.from(lista.children).map(li => {
        return li.firstChild.textContent.trim(); 
    });

    localStorage.setItem('tareas', JSON.stringify(tareasArray));

    if (tareasArray.length === 0) {
        parrafo.style.display = 'block';
    } else {
        parrafo.style.display = 'none';
    }
};


function eliminarTarea(event) {
    const tareaCompleta = event.currentTarget.parentNode;
    tareaCompleta.remove();
    actualizarEstadoYGuardar();
}

function crearTareaElemento(texto) {
    const li = document.createElement("li");
    li.textContent = texto;
    li.className = 'tarea-item';

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.className = 'btn-eliminar';
    
    btnEliminar.addEventListener('click', eliminarTarea);
    
    li.appendChild(btnEliminar);
    return li;
}



function cargarTareasIniciales() {
    const tareasGuardadas = localStorage.getItem('tareas');
    
    if (tareasGuardadas) {
        const tareasArray = JSON.parse(tareasGuardadas);
        
        tareasArray.forEach(texto => {
            const tarea = crearTareaElemento(texto);
            lista.appendChild(tarea);
        });
    }
    
    actualizarEstadoYGuardar();
}



botonAgregar.addEventListener('click', () => {
    const texto = input.value.trim();

    if (texto === "") {
        parrafo.textContent = "Error: Debes de escribir una tarea.";
        parrafo.style.display = 'block';
        return;
    }

    parrafo.textContent = "No hay tareas";
    
    const nuevaTarea = crearTareaElemento(texto);
    lista.appendChild(nuevaTarea);
    
    actualizarEstadoYGuardar(); 
    
    input.value = "";
});

cargarTareasIniciales();

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        botonAgregar.click();
    }
});