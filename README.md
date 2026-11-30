# Portafolio

Portafolio personal de proyectos tecnológicos con diseño futurista: fondo de estrellas animado, efectos *glitch*, terminal interactiva y tarjetas de proyectos con estado "en desarrollo".

Es un único archivo `index.html` (HTML, CSS y JavaScript sin dependencias). Para verlo, basta con abrirlo en el navegador.

## Agregar un proyecto

En `index.html`, busca el arreglo `const PROJECTS` y añade o edita un objeto:

```js
{
  title: "Mi App de Finanzas",
  category: "Web",          // también genera el botón de filtro
  year: "2027",
  status: "live",           // "live" = publicado | "wip" = en desarrollo
  progress: 60,             // solo para "wip" (0-100)
  description: "Descripción corta del proyecto.",
  tags: ["React", "Node.js"],
  image: "img/finanzas.png",            // opcional
  demo: "https://...",                  // opcional
  code: "https://github.com/cireman/...", // opcional
}
```

Mientras un proyecto tenga `status: "wip"`, su tarjeta muestra la animación de "en desarrollo" y la barra de progreso.

## Personalizar

- Nombre: busca `TU/NOMBRE` y `Tu Nombre`.
- Correo: busca `tucorreo@ejemplo.com`.
- Redes sociales: reemplaza los `href="#"` de la sección de contacto.
