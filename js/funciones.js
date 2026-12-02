const botonAbrir = document.querySelector(".abrir");
const botonCerrar = document.querySelector(".cerrar");
const menu = document.querySelector("header nav");

botonAbrir.addEventListener("click", () => menu.classList.add("desplegado"));

botonCerrar.addEventListener("click", () => menu.classList.remove("desplegado"));

const tarjetas = document.querySelectorAll(".item-pregunta")

tarjetas.forEach((tarjeta) => {
  const boton = tarjeta.querySelector(".pregunta");

  boton.addEventListener("click", () => {
    tarjeta.classList.toggle("abierta");
  });
});

