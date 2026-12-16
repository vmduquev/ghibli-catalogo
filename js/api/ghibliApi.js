// Capa de acceso a la API REST (solo peticiones GET)
const BASE_URL = 'https://ghibliapi.vercel.app';

export async function obtenerPeliculas() {
    const respuesta = await fetch(`${BASE_URL}/films`);

    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al consultar la API`);
    }

    return await respuesta.json();
}
