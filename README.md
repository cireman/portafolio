# Portafolio

Portafolio personal de proyectos tecnológicos con diseño futurista: fondo de estrellas animado, efectos *glitch*, terminal interactiva y tarjetas de proyectos con estado "en desarrollo".

Está hecho con HTML, CSS y JavaScript sin dependencias, separado en tres archivos:

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura y contenido de la página |
| `styles.css` | Estilos, colores y animaciones |
| `script.js` | Proyectos, interacciones y efectos animados |

Para verlo, abre `index.html` en el navegador (los tres archivos deben estar en la misma carpeta).

## Agregar un proyecto

En `script.js`, busca el arreglo `const PROJECTS` y añade o edita un objeto:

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

En `index.html`:

- Nombre: busca `TU/NOMBRE` y `Tu Nombre`.
- Correo: busca `tucorreo@ejemplo.com`.
- Redes sociales: reemplaza los `href="#"` de la sección de contacto.
