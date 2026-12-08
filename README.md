# Menú hamburguesa (aparece en todas las páginas)
En este bloque de código lo que hice fue crear 3 constantes (botonAbrir, botonCerrar y menú) que seleccionan mediante document.querySelector los botones .abrir, .cerrar y el nav que se encuentra dentro del header. Después lo que hice fue decirle a cada botón que escuche el evento click mediante un addEventListener. Al pulsal el botón abrir, se le añade la clase .desplegado al menú mediante classList.add, y al pulsar el botón cerrar se quita la clase con classList.remove. El css hace el resto del trabajo al mostrar y ocultar el menú según se le añada o se le quite la clase.

# Tarjetas desplegables (aparecen en el index y en sobre mi)
En este bloque creé una constante tarjetas que selecciona con document.querySelectorAll todos los elemntos que tengan la clase .item-pregunta. Luego usé un forEach para que recorra uno a uno todos los elementos de la constante tarjetas. Dentro del forEach creé la constante boton en la que selecciono los elementos con la clase .pregunta mmediante un querySelector. Después le añado un addEventListener a boton para que escuche el evento click, al pulsarlo classList.toggle se encarga de añadir la clase abierta a la tarjeta si no la tiene y de quitarsela si yala tiene. Con esto conseguía que cada tarjeta se abriera y cerrase independientemente de las demás. El css se encarga de mostrar u ocultar la respuesta según tenga o no la clase abierta.

# Slide (aparece en el hero del index)
Para este bloque lo primero que hice fue crear las constantes. Primero creé la constante pista donde seleccioné la pista que contiene las imágenes, después todas las imágenes con document.querySelectorAll y los botones anterior y siguiente. Luego creé la variable índice que empieza en 0 y guarda la imagen que se está mostrando. Una vez tenía todas mis constantes y la variable, me creé la función mostrarImagen que desplaza la pista donde se encuentran todas las imágenes con translateX, moviéndola un 100% por cada posición de mi índice, de esta forma cada imagten ocupa todo el ancho visible cuando se muestren. Al botón siguiente le añadí un addEventListener para que escuchara el evento click, de manera que cuando este evento se produzca, el índice aumenta en 1 y con el operador módulo e imágenes.length vuelve a 0 al llegar a la última imagen. Al botón anterior también le añadí un addEventListener para el evento click, pero en este caso le dije que al índice se le resta 1, y como se le suma immagenes.length antes del operador módulo, al retroceder desde la primera imagen salta a la última en lugar de tener un valor negativo. De esta forma conseguía que el carrusel fuera circular en las dos direcciones.

```mermaid
flowchart TD
    A["Inicio"]
    B["Proyectos"]
    C["Sobre mí"]
    D["Contacto"]

    A <--> B
    A <--> C
    A <--> D

    H["Header"]
    F["Footer"]

    H -.->A
    H -.->B
    H -.->C
    H -.->D

    F -.->A
    F -.->B
    F -.->C
    F -.->D
```

