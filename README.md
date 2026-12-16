# Catálogo Studio Ghibli

Proyecto final de Desarrollo Web 1 (2026-02). Aplicación web en JavaScript Vanilla que muestra un catálogo de películas de Studio Ghibli en tarjetas, con una interfaz inspirada en Netflix.

## API utilizada

[Studio Ghibli API](https://ghibliapi.vercel.app/) — API REST pública, sin autenticación. Se usa el endpoint `GET /films` con `fetch()` y `async/await`.

## Estructura del proyecto

```
ghibli-catalogo/
├── index.html
├── package.json
├── README.md
├── css/
│   └── styles.css
└── js/
    ├── main.js                  # Punto de entrada: orquesta API, tarjetas y paginación
    ├── api/
    │   └── ghibliApi.js         # Petición GET a la API
    └── components/
        ├── card.js              # Componente tarjeta (imagen, título, año)
        └── pagination.js        # Componente de paginación
```

## Cómo ejecutarlo

El proyecto usa módulos ES (`type="module"`), por lo que debe abrirse desde un servidor local (no con doble clic sobre `index.html`).

abrir la carpeta en VS Code y usar la extensión **Live Server** sobre `index.html`.
    - Despues de instalar la extensión Live server, se da click izquierdo en el index.html y se selecciona la opción: "Open with live server".

## Funcionalidades

- Consumo de API REST con `fetch()`, `async` y `await`.
- Tarjetas generadas dinámicamente con JavaScript (el HTML no contiene tarjetas).
- Cada tarjeta muestra póster, título y año de publicación.
- Paginación de 8 películas por página (la API devuelve todo el listado, por lo que la paginación se hace en el cliente).
- Manejo de errores y mensaje de carga.

