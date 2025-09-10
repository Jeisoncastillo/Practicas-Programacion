const titulo = document.getElementById('titulo');
const btn = document.getElementById('btn');

const mensajes = ["¡Bienvenido! 👋🏽", "😅 klk✨"];
let indice = 0;

function colorAleatorioSuave() {
  const h = Math.floor(Math.random() * 360);
  const s = 80 + Math.floor(Math.random() * 20); // 80–99%
  const l = 85 + Math.floor(Math.random() * 10); // 85–94%
  return `hsl(${h} ${s}% ${l}%)`;
}

function alternarTitulo() {
  indice = indice ^ 1; // alterna 0 <-> 1
  titulo.textContent = mensajes[indice];
}

function cambiarTodo() {
  document.body.style.backgroundColor = colorAleatorioSuave();
  alternarTitulo();
}

btn.addEventListener('click', cambiarTodo);

// Accesibilidad: activar con teclado cuando el botón tiene foco
btn.addEventListener('keyup', (e) => {
  if (e.key === ' ' || e.key === 'Enter') cambiarTodo();
});
