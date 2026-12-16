import { obtenerPeliculas } from './api/ghibliApi.js';
import { crearTarjeta } from './components/card.js';
import { renderizarPaginacion } from './components/pagination.js';

const ELEMENTOS_POR_PAGINA = 8;

const catalogo = document.getElementById('catalogo');
const paginacion = document.getElementById('paginacion');
const estado = document.getElementById('estado');

let peliculas = [];
let paginaActual = 1;

function mostrarPagina(pagina) {
    paginaActual = pagina;

    const inicio = (pagina - 1) * ELEMENTOS_POR_PAGINA;
    const fin = inicio + ELEMENTOS_POR_PAGINA;
    const totalPaginas = Math.ceil(peliculas.length / ELEMENTOS_POR_PAGINA);

    catalogo.innerHTML = '';
    peliculas.slice(inicio, fin).forEach(pelicula => {
        catalogo.append(crearTarjeta(pelicula));
    });

    renderizarPaginacion(paginacion, paginaActual, totalPaginas, mostrarPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function iniciar() {
    estado.textContent = 'Cargando películas...';

    try {
        peliculas = await obtenerPeliculas();
        estado.textContent = '';
        mostrarPagina(1);
    } catch (error) {
        console.error(error);
        estado.textContent = 'No se pudo cargar el catálogo. Intenta de nuevo más tarde.';
    }
}

iniciar();
