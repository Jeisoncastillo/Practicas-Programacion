let nombreJugador = '';
let partidasJugadas = 0;
let maxPartidas = 3;
let puntajeJugador = 0;
let puntajeMaquina = 0;

function comenzarJuego() {
  const inputNombre = document.getElementById('nombreJugador');
  const nombre = inputNombre.value.trim();

  if (nombre === '') {
    alert('Por favor, ingresa tu nombre para comenzar.');
    return;
  }

  nombreJugador = nombre;

  document.getElementById('form-nombre').style.display = 'none';
  document.getElementById('juego').style.display = 'block';

  partidasJugadas = 0;
  puntajeJugador = 0;
  puntajeMaquina = 0;

  mostrarResultado(`¡Hola, ${nombreJugador}! Elige Piedra, Papel o Tijeras para jugar.`);
  actualizarScore();
}

function jugar(eleccionUsuario) {
  if (partidasJugadas >= maxPartidas) {
    mostrarResultado(`El juego terminó. Pulsa "Reiniciar" para jugar de nuevo.`);
    return;
  }

  const opciones = ['piedra', 'papel', 'tijeras'];
  const eleccionMaquina = opciones[Math.floor(Math.random() * opciones.length)];

  let resultado = '';

  if (eleccionUsuario === eleccionMaquina) {
    resultado = `Empate: ambos eligieron ${eleccionUsuario}.`;
  } else if (
    (eleccionUsuario === 'piedra' && eleccionMaquina === 'tijeras') ||
    (eleccionUsuario === 'papel' && eleccionMaquina === 'piedra') ||
    (eleccionUsuario === 'tijeras' && eleccionMaquina === 'papel')
  ) {
    resultado = `¡Ganaste esta ronda, ${nombreJugador}! ${eleccionUsuario} vence a ${eleccionMaquina}.`;
    puntajeJugador++;
  } else {
    resultado = `Perdiste esta ronda, ${nombreJugador}: ${eleccionMaquina} vence a ${eleccionUsuario}.`;
    puntajeMaquina++;
  }

  partidasJugadas++;
  mostrarResultado(resultado);
  actualizarScore();

  if (partidasJugadas === maxPartidas) {
    declararGanador();
    bloquearBotones(true);
    mostrarBotonReiniciar(true);
  }
}

function mostrarResultado(texto) {
  document.getElementById('resultado').textContent = texto;
}

function actualizarScore() {
  document.getElementById('score').textContent = `Score - ${nombreJugador}: ${puntajeJugador} | Máquina: ${puntajeMaquina}`;
}

function declararGanador() {
  let mensajeFinal = '';
  if (puntajeJugador > puntajeMaquina) {
    mensajeFinal = `¡Felicidades ${nombreJugador}, ganaste el juego! 🎉`;
  } else if (puntajeJugador < puntajeMaquina) {
    mensajeFinal = `Lo siento, ${nombreJugador}, ganó la máquina. Inténtalo otra vez.`;
  } else {
    mensajeFinal = 'El juego terminó en empate.';
  }
  mostrarResultado(mensajeFinal);
}

function bloquearBotones(bloquear) {
  const botones = document.querySelectorAll('.botones button');
  botones.forEach(btn => btn.disabled = bloquear);
}

function mostrarBotonReiniciar(mostrar) {
  const btnReiniciar = document.getElementById('btnReiniciar');
  btnReiniciar.style.display = mostrar ? 'inline-block' : 'none';
}

function reiniciarJuego() {
  partidasJugadas = 0;
  puntajeJugador = 0;
  puntajeMaquina = 0;
  mostrarResultado(`¡Hola, ${nombreJugador}! Elige Piedra, Papel o Tijeras para jugar.`);
  actualizarScore();
  bloquearBotones(false);
  mostrarBotonReiniciar(false);
}
