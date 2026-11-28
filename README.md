# DISEÑO PORTFOLIO PEC 4

Para este proyecto decidí crear un portfolio personal, ya que en el mundo creativo es muy importante tener un sitio donde mostrar los trabajos realizados y los servicios que puedes llegar a ofrecer. La web a sido diseñada a mano, en las anteriores PECs se buscó la estructura y apariencia que quería darle, y en esta pasé todo eso a código. Lo más difícil de todo ha sido la parte de que la web sea responsive y se adaptara a los distintos tamaños, algo que considero que no he logrado del todo. 

## ¿QUÉ CONTIENE?

La web está compuesta por cuatro páginas. En el "Inicio" me presento, muestro una selección de proyectos y dejo preparado un apartado de preguntas frecuentes. En "Proyectos" están las galerías de la revista APEX, Castro GT y Deluxe Carshop. "Sobre mí" recoge cómo trabajo, mi formación, mi experiencia y mis especialidades. Por último, en "Contacto" están mis datos, mis redes sociales y un formulario para que cada persona me cuente quién es y qué proyecto tiene en mente.

Todo comparte la misma identidad visual: negro, blanco y verde lima, con las tipografías Unbounded para los títulos y Manrope para el texto. La maquetación se apoya en CSS Grid y Flexbox, y se adapta a tablet y móvil con media queries. El header y el Footer son comunes a todas las páginas, y las imágenes de los proyectos se amplían ligeramente al pasar el cursor del ratón por encima. En móvil, el menú se abre y se cierra con un código JavaScript que vimos en una de las clases, lo que hace este código es añadir y quitar el desplegado, y es el CSS el que se encarga de la transición.

El formulario ya tiene etiquetas, autocompletado, campos obligatorios, validación básica del correo y una casilla para aceptar la política de privacidad. Eso sí, de momento es solo diseño: todavía no envía nada a ningún servicio. Las preguntas frecuentes están igual, maquetadas pero sin respuestas ni desplegables.

## ¿CÓMO ESTÁ ORGANIZADO?

Los cuatro archivos HTML contienen la estructura y el contenido de cada página. La carpeta CSS/ guarda una hoja de estilos general y una propia para cada página, js/funciones.js controla el menú móvil e IMG/ reúne las imágenes. Las tipografías se cargan desde Google Fonts.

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

## LO QUE QUEDA POR HACER PARA LA PEC 5

Todavía falta escribir las respuestas de las preguntas frecuentes y programar que se abran y se cierren.

También debo crear el slide del hero en el index.html, y otro para el apartado de proyectos en vista de móvil y tablet.
