// ======= LABORATORIO VIRTUAL =======
const botones = document.querySelectorAll('.sal');
const llama = document.getElementById('llama');
const infoSal = document.getElementById('info-sal');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    const color = boton.dataset.color;
    const nombre = boton.dataset.nombre;
    const explica = boton.dataset.explica;

    llama.style.background = `radial-gradient(ellipse at center, ${color}, transparent 70%)`;
    infoSal.innerHTML = `<h3>${nombre}</h3><p>${explica}</p>`;
  });
});

// ======= VENTANA MODAL DE LAS ETAPAS =======
const infoEtapas = {
  disolucion: {
    titulo: "💧 1. Disolución y Volatilización",
    texto: "Al mezclar el alcohol y la sal y batir rápidamente, hacemos que los cristales se dispersen. Cuando acercamos la flama, provocamos que el alcohol combustione. Al evaporarse el alcohol, este arrastra partículas microscópicas de la sal hacia la zona más caliente de la flama. ¡Es como un río de alcohol que se lleva a los átomos a la fiesta!"
  },
  atomizacion: {
    titulo: "💥 2. Atomización",
    texto: "Dentro de la flama caliente, el calor es tan intenso que los enlaces iónicos de la sal se rompen. Algunos iones metálicos ganan electrones temporalmente y pasan a estado gaseoso como átomos neutros. Básicamente, el calor destruye la estructura de la sal y libera a los átomos metálicos para que actúen por su cuenta en el fuego."
  },
  excitacion: {
    titulo: "⚡ 3. Excitación Electrónica",
    texto: "Los átomos metálicos absorben la energía térmica del fuego. Esto provoca que sus electrones más externos salten desde su estado basal (estable) hacia orbitales de mayor energía. ¡Es como si los electrones se subieran a un trampolín gracias al calor!"
  },
  emision: {
    titulo: "✨ 4. Emisión de Fotones",
    texto: "El estado excitado es muy inestable. Casi al instante, los electrones caen de regreso a su nivel original y liberan la energía sobrante en forma de radiación electromagnética (fotones). Si esa energía cae dentro del espectro visible (entre 400 y 700 nm), nuestros ojos perciben el color específico de cada elemento."
  }
};

const modal = document.getElementById("modal-quimica");
const modalTitulo = document.getElementById("modal-titulo");
const modalTexto = document.getElementById("modal-texto");

function abrirModal(etapa) {
  modalTitulo.innerText = infoEtapas[etapa].titulo;
  modalTexto.innerText = infoEtapas[etapa].texto;
  modal.classList.add("mostrar");
}

function cerrarModal() {
  modal.classList.remove("mostrar");
}

window.onclick = function(event) {
  if (event.target == modal) {
    cerrarModal();
  }
}

// ======= QUIZ ALEATORIO (10 PREGUNTAS, ELIGE 4) =======
const bancoPreguntas = [
  {
    pregunta: "¿Qué color hace el Cloruro de Sodio (NaCl)?",
    opciones: ["Amarillo", "Verde", "Azul", "Rojo"],
    correcta: 0
  },
  {
    pregunta: "¿Por qué los átomos emiten luz de colores?",
    opciones: [
      "Porque se pintan",
      "Porque los electrones saltan y al bajar sueltan luz",
      "Porque el fuego es de colores",
      "Porque el alcohol es mágico"
    ],
    correcta: 1
  },
  {
    pregunta: "¿Qué sal da un color rojo profundo a 671 nm?",
    opciones: ["Potasio", "Calcio", "Litio", "Magnesio"],
    correcta: 2
  },
  {
    pregunta: "El magnesio emite luz...",
    opciones: ["Verde", "Ultravioleta (no visible)", "Amarilla", "Rosa"],
    correcta: 1
  },
  {
    pregunta: "¿Qué sal produce una llama violeta o lila?",
    opciones: ["Cloruro de Calcio", "Cloruro de Sodio", "Cloruro de Potasio", "Cloruro Cúprico"],
    correcta: 2
  },
  {
    pregunta: "En la etapa de 'Atomización', ¿qué pasa con los enlaces de la sal?",
    opciones: ["Se hacen más fuertes", "Se rompen por el calor", "Se vuelven azules", "Desaparecen sin razón"],
    correcta: 1
  },
  {
    pregunta: "¿Qué metal produce una llama de color verde-azul?",
    opciones: ["Cobre", "Litio", "Sodio", "Potasio"],
    correcta: 0
  },
  {
    pregunta: "¿Qué significa que un electrón esté en 'estado excitado'?",
    opciones: ["Que está enojado", "Que saltó a un nivel de mayor energía", "Que se rompió", "Que se convirtió en luz"],
    correcta: 1
  },
  {
    pregunta: "El Cloruro de Calcio (CaCl₂) produce un color...",
    opciones: ["Amarillo", "Naranja rojizo", "Morado", "Verde"],
    correcta: 1
  },
  {
    pregunta: "¿Qué parte del átomo es la que salta y libera la luz?",
    opciones: ["El núcleo", "Los protones", "Los electrones", "Los neutrones"],
    correcta: 2
  }
];

let preguntasSeleccionadas = [];
let indiceActual = 0;
let aciertos = 0;

const preguntaEl = document.getElementById('pregunta');
const opcionesEl = document.getElementById('opciones');
const mensajeEl = document.getElementById('mensaje-quiz');

// Función para mezclar el arreglo (Algoritmo Fisher-Yates)
function mezclarArreglo(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function iniciarQuiz() {
  // Mezclamos el banco completo y tomamos solo las primeras 4
  preguntasSeleccionadas = mezclarArreglo([...bancoPreguntas]).slice(0, 4);
  indiceActual = 0;
  aciertos = 0;
  mostrarPregunta();
}

function mostrarPregunta() {
  const p = preguntasSeleccionadas[indiceActual];
  preguntaEl.textContent = `Pregunta ${indiceActual + 1}/4: ${p.pregunta}`;
  opcionesEl.innerHTML = '';
  mensajeEl.textContent = '';

  p.opciones.forEach((opcion, i) => {
    const btn = document.createElement('button');
    btn.textContent = opcion;
    btn.addEventListener('click', () => responder(i, btn));
    opcionesEl.appendChild(btn);
  });
}

function responder(indice, boton) {
  const p = preguntasSeleccionadas[indiceActual];
  const todos = opcionesEl.querySelectorAll('button');

  todos.forEach(b => b.disabled = true);

  if (indice === p.correcta) {
    boton.classList.add('correcta');
    mensajeEl.textContent = '✅ ¡Correcto! ¡Eres un gran científico!';
    aciertos++;
  } else {
    boton.classList.add('incorrecta');
    todos[p.correcta].classList.add('correcta');
    mensajeEl.textContent = `❌ Casi... La respuesta correcta era: ${p.opciones[p.correcta]}`;
  }

  indiceActual++;
  setTimeout(() => {
    if (indiceActual < preguntasSeleccionadas.length) {
      mostrarPregunta();
    } else {
      preguntaEl.textContent = `🎉 ¡Terminaste! Acertaste ${aciertos} de 4`;
      opcionesEl.innerHTML = '';
      mensajeEl.textContent = aciertos === 4
        ? '¡Eres un experto en química! 🏆'
        : '¡Sigue practicando, pequeño científico! 🧪';
    }
  }, 1800);
}

// Iniciar el quiz cuando carga la página
iniciarQuiz();