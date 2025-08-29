  // Ordenar frutas
  const btnSort = document.getElementById('btnSort');
  const outputSort = document.getElementById('outputSort');
  if (btnSort && outputSort) {
    btnSort.addEventListener('click', () => {
      frutas.sort();
      outputSort.textContent = frutas.join(', ');
    });
  }
  // Mostrar frutas con for
  const btnFor = document.getElementById('btnFor');
  const outputFor = document.getElementById('outputFor');
  if (btnFor && outputFor) {
    btnFor.addEventListener('click', () => {
      let resultado = '';
      for (let i = 0; i < 2; i++) {
        resultado += frutas[i] + (i < frutas.length - 1 ? ', ' : '');
        console.log(`for vuelta ${i}:`, frutas[i]);
      }
      outputFor.textContent = resultado;
    });
  }

  // Mostrar frutas con forEach
  const btnForEach = document.getElementById('btnForEach');
  const outputForEach = document.getElementById('outputForEach');
  if (btnForEach && outputForEach) {
    btnForEach.addEventListener('click', () => {
      let resultado = '';
      frutas.forEach((fruta, idx) => {
        resultado += fruta + (idx < frutas.length - 1 ? ', ' : '');
        console.log(`forEach vuelta ${idx}:`, fruta);
      });
      outputForEach.textContent = resultado;
    });
  }
// Ejemplo de función
function saludar(nombre) {
    console.log(nombre)
  return `Hola, ${nombre}!`;
}

// Ejemplo de array
let frutas = ['Manzana', 'Banana', 'Naranja'];

// Agregar elemento al array
function agregarFruta(fruta) {
  frutas.push(fruta);
  console.log(frutas)
    console.log('ayudaaaa')

}

// Quitar el último elemento del array
function quitarUltimaFruta() {
  return frutas.pop();
}

function quitarPrimeraFruta() {
  return frutas.shift();
}

function quitarFrutaPorIndex(index) {
  if (index >= 0 && index < frutas.length) {
    return frutas.splice(index, 1)[0];
  }
  return null;
}

// Buscar una fruta en el array
function buscarFruta(fruta) {
  return frutas.includes(fruta);
}

// Ejemplo de if
function esMayorDeEdad(edad) {
  if (edad >= 18) {
    return 'Es mayor de edad';
  } else {
    return 'Es menor de edad';
  }
}

// DOM para mostrar ejemplos interactivos
window.addEventListener('DOMContentLoaded', () => {
  // Saludo interactivo
  const inputNombre = document.getElementById('inputNombre');
  const outputSaludo = document.getElementById('outputSaludo');
  inputNombre.addEventListener('input', () => {
    outputSaludo.textContent = saludar(inputNombre.value.trim() || 'desconocido');
  });

  // Mostrar array
  const btnArray = document.getElementById('btnArray');
  const outputArray = document.getElementById('outputArray');
  btnArray.addEventListener('click', () => {
    outputArray.textContent = frutas.join(', ');
  });

  // Agregar fruta
  const inputAgregar = document.getElementById('inputAgregar');
  const btnAgregar = document.getElementById('btnAgregar');
  if (inputAgregar && btnAgregar) {
    btnAgregar.addEventListener('click', () => {
      const fruta = inputAgregar.value.trim();
      if (fruta) {
        agregarFruta(fruta);
        outputArray.textContent = frutas.join(', ');
        inputAgregar.value = '';
      }
    });
  }

  // Quitar última fruta
  const btnQuitar = document.getElementById('btnQuitar');
  if (btnQuitar) {
    btnQuitar.addEventListener('click', () => {
      const quitada = quitarUltimaFruta();
      outputArray.textContent = frutas.join(', ');
      if (quitada) {
        alert('Quitaste: ' + quitada);
      }
    });
  }

  // Quitar primera fruta
  const btnQuitarPrimera = document.getElementById('btnQuitarPrimera');
  if (btnQuitarPrimera) {
    btnQuitarPrimera.addEventListener('click', () => {
      const quitada = quitarPrimeraFruta();
      outputArray.textContent = frutas.join(', ');
      if (quitada) {
        alert('Quitaste: ' + quitada);
      }
    });
  }

  // Quitar fruta por índice
  const btnQuitarIndex = document.getElementById('btnQuitarIndex');
  const inputQuitarIndex = document.getElementById('inputQuitarIndex');
  if (btnQuitarIndex && inputQuitarIndex) {
    btnQuitarIndex.addEventListener('click', () => {
      const idx = parseInt(inputQuitarIndex.value, 10);
      if (!isNaN(idx)) {
        const quitada = quitarFrutaPorIndex(idx);
        outputArray.textContent = frutas.join(', ');
        if (quitada) {
          alert('Quitaste: ' + quitada);
        } else {
          alert('Índice inválido');
        }
      }
    });
  }

  // Buscar fruta
  const inputBuscar = document.getElementById('inputBuscar');
  const btnBuscar = document.getElementById('btnBuscar');
  const outputBuscar = document.getElementById('outputBuscar');
  if (inputBuscar && btnBuscar && outputBuscar) {
    btnBuscar.addEventListener('click', () => {
      const fruta = inputBuscar.value.trim();
      if (fruta) {
    
          if(buscarFruta(fruta) === true) {
            outputBuscar.textContent = `Sí, ${fruta} está en el array.`;
          } else {
            outputBuscar.textContent = `No, ${fruta} no está en el array.`;
          }
      } else {
        outputBuscar.textContent = '';
      }
    });
  }

  // If interactivo
  const inputEdad = document.getElementById('inputEdad');
  const outputEdad = document.getElementById('outputEdad');
  inputEdad.addEventListener('input', () => {
    const valor = parseInt(inputEdad.value, 10);
    if (!isNaN(valor)) {
      outputEdad.textContent = esMayorDeEdad(valor);
    } else {
      outputEdad.textContent = '';
    }
  });
});
