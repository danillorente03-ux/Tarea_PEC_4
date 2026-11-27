# Portfolio de Daniel Llorente — PEC 4

Portfolio personal desarrollado con HTML, CSS y JavaScript para presentar mis servicios de diseño gráfico y marketing digital, mostrar algunos trabajos y facilitar el contacto.

## Qué se ha hecho

Se han creado cuatro páginas:

- [Inicio](index.html): presentación, selección de proyectos, breve introducción personal y apartado de preguntas frecuentes.
- [Proyectos](proyectos.html): galerías de trabajos de la revista APEX, Castro GT y Deluxe Carshop.
- [Sobre mí](sobre_mi.html): presentación personal, metodología de trabajo, formación, experiencia y especialidades.
- [Contacto](contactar.html): datos de contacto, enlaces a redes sociales y formulario con campos para los datos del usuario y la descripción de su proyecto.

La web mantiene una identidad visual común basada en negro, blanco roto y verde lima, con las tipografías Unbounded y Manrope. La maquetación utiliza CSS Grid y Flexbox, con ajustes para tablet y móvil mediante media queries, principalmente a 800 px y 500 px.

Se ha preparado una cabecera y un pie de página comunes, además de efectos de ampliación al pasar el cursor sobre las imágenes de los proyectos. El menú de navegación móvil se abre y se cierra con JavaScript, añadiendo o quitando una clase que activa su transición en CSS.

El formulario incluye etiquetas, autocompletado, campos obligatorios, validación básica del correo mediante HTML y una casilla de aceptación de privacidad. Su diseño está realizado, pero todavía no envía consultas a un servicio real. Las preguntas frecuentes también están maquetadas, aunque aún no tienen respuestas ni comportamiento desplegable.

## Organización

- Los cuatro archivos HTML contienen la estructura y el contenido de cada página.
- [CSS/](CSS/) contiene una hoja de estilos general y una específica para cada página.
- [js/funciones.js](js/funciones.js) controla la apertura y el cierre del menú móvil.
- [IMG/](IMG/) contiene las imágenes del portfolio.
- Las tipografías se solicitan mediante Google Fonts. El CSS también incluye referencias a archivos locales de fuentes que no están presentes en el proyecto.

Para consultar el proyecto en local basta con abrir [index.html](index.html) en un navegador. No requiere instalación de dependencias.

## Pendientes para la PEC 5

Estas tareas se proponen a partir del estado actual del código y deberán ajustarse a los requisitos del enunciado de la PEC 5.

- **Corregir la navegación:** los enlaces utilizan nombres como `index_proyectos.html`, `index_sobre_mi.html` e `index_contactar.html`, pero las páginas existentes se llaman [proyectos.html](proyectos.html), [sobre_mi.html](sobre_mi.html) y [contactar.html](contactar.html).
- **Completar las preguntas frecuentes:** redactar las respuestas y programar su apertura y cierre.
- **Completar el formulario:** configurar el destino del envío y mostrar mensajes de éxito o error. Actualmente utiliza `action="#"`.
- **Revisar el contacto y la privacidad:** sustituir los enlaces provisionales del correo por enlaces `mailto:` e incorporar el contenido y el enlace de la política de privacidad.
- **Mejorar la accesibilidad:** añadir nombres accesibles a los botones del menú, indicar su estado de apertura y revisar el uso del teclado y la gestión del foco.
- **Revisar los datos de las páginas:** cambiar `lang="en"` por `lang="es"`, sustituir el título genérico «Document» y añadir descripciones adecuadas.
- **Pulir los contenidos:** sustituir el texto provisional de «Sobre mí» y revisar la jerarquía de los encabezados.
- **Repasar los estilos y la adaptación móvil:** corregir la declaración inválida `height: aspect-ratio` de [CSS/estilo_index.css](CSS/estilo_index.css), revisar los campos del formulario que siguen en dos columnas y comprobar el tamaño del botón de envío en pantallas pequeñas. Revisar también cómo acceder a los proyectos e imágenes que se ocultan en pantallas de hasta 800 px.
- **Realizar una comprobación final:** validar HTML y CSS, optimizar el peso de las imágenes, corregir o retirar las referencias a fuentes locales ausentes y probar todas las páginas en distintos tamaños de pantalla y navegadores.
