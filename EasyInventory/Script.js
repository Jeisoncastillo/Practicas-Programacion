"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // ---------- Estado ----------
  let inventario = [];
  let historial = [];

  // ---------- Utilidades ----------
  const fmtFecha = () => new Date().toLocaleString("es-DO", { hour12: false });
  const norm = (s) => s.trim().toLowerCase();

  function crearElemento(tag, opciones = {}) {
    const el = document.createElement(tag);
    if (opciones.texto) el.textContent = opciones.texto;
    if (opciones.html) el.innerHTML = opciones.html;
    if (opciones.clase) el.className = opciones.clase;
    if (opciones.attrs) {
      for (const [k, v] of Object.entries(opciones.attrs)) el.setAttribute(k, v);
    }
    return el;
  }

  // ---------- Persistencia ----------
  function guardarDatos() {
    localStorage.setItem("inventario", JSON.stringify(inventario));
    localStorage.setItem("historial", JSON.stringify(historial));
  }

  function cargarDatos() {
    const inv = localStorage.getItem("inventario");
    const hist = localStorage.getItem("historial");
    if (inv) inventario = JSON.parse(inv);
    if (hist) historial = JSON.parse(hist);
  }

  // ---------- Construcción del DOM ----------
  const app = document.getElementById("app");

  const titulo = crearElemento("h1", { texto: "Easy Inventory" });
  app.appendChild(titulo);

  // --- Formulario Agregar Producto ---
  const seccionAgregar = crearElemento("section");
  seccionAgregar.appendChild(crearElemento("h2", { texto: "Agregar producto" }));
  const inputNombre = crearElemento("input", { attrs: { type: "text", placeholder: "Nombre del producto" } });
  const inputCantidad = crearElemento("input", { attrs: { type: "number", placeholder: "Cantidad", min: "1" } });
  const btnAgregar = crearElemento("button", { texto: "Agregar" });
  seccionAgregar.append(inputNombre, inputCantidad, btnAgregar);
  app.appendChild(seccionAgregar);

  // --- Formulario Entrada/Salida ---
  const seccionMov = crearElemento("section");
  seccionMov.appendChild(crearElemento("h2", { texto: "Entrada / Salida" }));
  const inputMovNombre = crearElemento("input", { attrs: { type: "text", placeholder: "Nombre del producto" } });
  const inputMovCantidad = crearElemento("input", { attrs: { type: "number", placeholder: "Cantidad", min: "1" } });
  const btnEntrada = crearElemento("button", { texto: "Entrada" });
  const btnSalida = crearElemento("button", { texto: "Salida" });
  seccionMov.append(inputMovNombre, inputMovCantidad, btnEntrada, btnSalida);
  app.appendChild(seccionMov);

  // --- Tabla Inventario ---
  const secInv = crearElemento("section");
  secInv.appendChild(crearElemento("h2", { texto: "Inventario en almacén" }));
  const tablaInv = crearElemento("table");
  const theadInv = crearElemento("thead", { html: "<tr><th>Producto</th><th>Cantidad</th></tr>" });
  const tbodyInv = crearElemento("tbody");
  tablaInv.append(theadInv, tbodyInv);
  secInv.appendChild(tablaInv);
  app.appendChild(secInv);

  // --- Tabla Historial ---
  const secHist = crearElemento("section");
  secHist.appendChild(crearElemento("h2", { texto: "Historial de movimientos" }));
  const tablaHist = crearElemento("table");
  const theadHist = crearElemento("thead", { html: "<tr><th>Producto</th><th>Movimiento</th><th>Cantidad</th><th>Fecha</th><th>Disponible</th></tr>" });
  const tbodyHist = crearElemento("tbody");
  tablaHist.append(theadHist, tbodyHist);
  secHist.appendChild(tablaHist);
  app.appendChild(secHist);

  // ---------- Render ----------
  function renderInventario() {
    tbodyInv.innerHTML = "";
    inventario.forEach((p) => {
      const tr = crearElemento("tr");
      tr.innerHTML = `<td>${p.nombre}</td><td>${p.cantidad}</td>`;
      tbodyInv.appendChild(tr);
    });
  }

  function renderHistorial() {
    tbodyHist.innerHTML = "";
    historial.forEach((mov) => {
      const tr = crearElemento("tr");
      tr.innerHTML = `
        <td>${mov.nombre}</td>
        <td>${mov.tipo}</td>
        <td>${mov.cantidad}</td>
        <td>${mov.fecha}</td>
        <td>${mov.disponible}</td>
      `;
      tbodyHist.appendChild(tr);
    });
  }

  function actualizarVista() {
    renderInventario();
    renderHistorial();
    guardarDatos();
  }

  // ---------- Lógica ----------
  function registrarMovimiento(nombre, tipo, cantidad, disponible) {
    historial.unshift({ nombre, tipo, cantidad, fecha: fmtFecha(), disponible });
  }

  function agregarProducto() {
    const nombre = inputNombre.value.trim();
    const cantidad = parseInt(inputCantidad.value);
    if (!nombre || isNaN(cantidad) || cantidad <= 0) {
      alert("Datos inválidos");
      return;
    }
    let prod = inventario.find((p) => norm(p.nombre) === norm(nombre));
    if (prod) {
      prod.cantidad += cantidad;
      registrarMovimiento(prod.nombre, "Nuevo producto", cantidad, prod.cantidad);
    } else {
      inventario.push({ nombre, cantidad });
      registrarMovimiento(nombre, "Nuevo producto", cantidad, cantidad);
    }
    actualizarVista();
    inputNombre.value = "";
    inputCantidad.value = "";
  }

  function mover(tipo) {
    const nombre = inputMovNombre.value.trim();
    const cantidad = parseInt(inputMovCantidad.value);
    if (!nombre || isNaN(cantidad) || cantidad <= 0) {
      alert("Datos inválidos");
      return;
    }
    let prod = inventario.find((p) => norm(p.nombre) === norm(nombre));
    if (!prod) return alert("Producto no encontrado");
    if (tipo === "Entrada") {
      prod.cantidad += cantidad;
    } else if (tipo === "Salida") {
      if (prod.cantidad < cantidad) return alert("Stock insuficiente");
      prod.cantidad -= cantidad;
    }
    registrarMovimiento(prod.nombre, tipo, cantidad, prod.cantidad);
    actualizarVista();
    inputMovNombre.value = "";
    inputMovCantidad.value = "";
  }

  // ---------- Eventos ----------
  btnAgregar.addEventListener("click", agregarProducto);
  btnEntrada.addEventListener("click", () => mover("Entrada"));
  btnSalida.addEventListener("click", () => mover("Salida"));

  // ---------- Inicialización ----------
  cargarDatos();
  actualizarVista();

  // --- Botón Resetear Sistema ---
const btnReset = crearElemento("button", { texto: "Resetear Inventario" });
btnReset.style.backgroundColor = "crimson";
btnReset.style.marginBottom = "20px";
btnReset.style.display = "block";
btnReset.addEventListener("click", () => {
  if (confirm("¿Estás seguro que quieres borrar todo el inventario y el historial?")) {
    inventario = [];
    historial = [];
    localStorage.removeItem("inventario");
    localStorage.removeItem("historial");
    actualizarVista();
  }
});
app.insertBefore(btnReset, app.firstChild); // Coloca el botón al inicio

});
