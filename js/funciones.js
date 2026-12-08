//menú hamburguesa
const botonAbrir = document.querySelector(".abrir");
const botonCerrar = document.querySelector(".cerrar");
const menu = document.querySelector("header nav");

botonAbrir.addEventListener("click", () => menu.classList.add("desplegado"));

botonCerrar.addEventListener("click", () => menu.classList.remove("desplegado"));

//Tarjetas desplegables de section preguntas frecuentes y antes de empezar
const tarjetas = document.querySelectorAll(".item-pregunta")

tarjetas.forEach((tarjeta) => {
  const boton = tarjeta.querySelector(".pregunta");
    boton.addEventListener("click", () => {
      tarjeta.classList.toggle("abierta");
  });
});

//Slide hero index.html
const pista = document.querySelector(".slide-estructura");
const imagenes = document.querySelectorAll(".slide-muestras img");
const anterior = document.querySelector(".anterior");
const siguiente = document.querySelector(".siguiente");
let indice = 0;

function mostrarImagen() {
  pista.style.transform = `translateX(-${indice * 100}%)`;
}

siguiente.addEventListener("click", () => {
  indice = (indice + 1) % imagenes.length;
  mostrarImagen();
});

anterior.addEventListener("click", () => {
  indice = (indice - 1 + imagenes.length) % imagenes.length;
  mostrarImagen();
});