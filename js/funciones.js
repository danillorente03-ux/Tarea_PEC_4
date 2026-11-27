
const botonAbrir = document.querySelector(".abrir");
const botonCerrar = document.querySelector(".cerrar");
const menu = document.querySelector("header nav");

botonAbrir.addEventListener("click", () => menu.classList.add("desplegado"));

botonCerrar.addEventListener("click", () => menu.classList.remove("desplegado"));
