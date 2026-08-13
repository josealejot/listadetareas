// Referencias a los elementos del DOM
const input = document.getElementById('ingresar-tarea');
const boton = document.getElementById('btn-crear');
const listaDeTareas = document.getElementById('lista-de-tareas');

function agregarTarea() {
  // Verificar si el input no está vacío
  if (input.value.trim() !== '') {
    
    // 1. Crear el contenedor de la tarea
    let tareaNueva = document.createElement('div');
    tareaNueva.classList.add('tarea');

    // 2. Crear el texto de la tarea
    let texto = document.createElement('p');
    texto.innerText = input.value;
    tareaNueva.appendChild(texto);

    // 3. Crear el contenedor para los íconos de acciones
    let iconos = document.createElement('div');
    iconos.classList.add('iconos');

    // --- ÍCONO DE TACHAR / COMPLETAR ---
    let completar = document.createElement('i');
    completar.classList.add('bi', 'bi-check-circle-fill', 'icono-completar');
    completar.addEventListener('click', () => {
      tareaNueva.classList.toggle('completada');
    });

    // --- ÍCONO DE EDITAR (Petición de la tarea) ---
    let editar = document.createElement('i');
    editar.classList.add('bi', 'bi-pencil-square', 'icono-editar');
    editar.addEventListener('click', () => {
      let textoActual = texto.innerText;
      let nuevoTexto = prompt('Edita tu tarea:', textoActual);
      
      if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
        texto.innerText = nuevoTexto.trim();
      }
    });

    // --- ÍCONO DE ELIMINAR ---
    let eliminar = document.createElement('i');
    eliminar.classList.add('bi', 'bi-trash3-fill', 'icono-eliminar');
    eliminar.addEventListener('click', (e) => {
      let tareaAEliminar = e.target.parentNode.parentNode;
      tareaAEliminar.remove();
    });

    // Agregar todos los íconos al contenedor de íconos
    iconos.appendChild(completar);
    iconos.appendChild(editar);
    iconos.appendChild(eliminar);

    // Agregar el contenedor de íconos a la tarea
    tareaNueva.appendChild(iconos);

    // 4. Agregar la tarea nueva a la lista de tareas
    listaDeTareas.appendChild(tareaNueva);

    // Limpiar el campo de texto
    input.value = '';
  } else {
    alert('Por favor ingresa una tarea.');
  }
}

// Evento al hacer clic en el botón "Crear Tarea"
boton.addEventListener('click', agregarTarea);

// Evento al presionar la tecla Enter en el input
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    agregarTarea();
  }
});