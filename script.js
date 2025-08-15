console.log("Calculadora En Consola");

function calcular(n1, n2, operacion) {
  if (operacion === "+") {
    return n1 + n2;
  } else if (operacion === "-") {
    return n1 - n2;
  } else if (operacion === "*") {
    return n1 * n2;
  } else if (operacion === "/") {
    return n2 !== 0 ? n1 / n2 : "Error: División por cero";
  } else if (operacion === "%") {
    const porcentaje = parseFloat(prompt("¿Qué porcentaje quieres calcular?"));
    const base = parseFloat(prompt("¿De qué número quieres calcularlo?"));
    return (porcentaje / 100) * base;
  } else {
    return "Operación no válida";
  }
}

// Pedir datos al usuario
const n1 = parseFloat(prompt("Escribe el primer número"));
const n2 = parseFloat(prompt("Escribe el segundo número"));
const operacion = prompt("Escribe la función (+,-,*,/,%):");

// Usar la función para calcular y guardar resultado
const resultado = calcular(n1, n2, operacion);

// Mostrar resultado
console.log("Resultado:", resultado);
alert("Resultado: " + resultado);

// Función para reiniciar la calculadora
function reiniciarCalculadora() {
  location.reload();
}

// Evento para el botón (clic)
document.getElementById("EmpezarCalculadora").addEventListener("click", reiniciarCalculadora);

// Evento para la tecla Enter en toda la página
document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    reiniciarCalculadora();
  }
});