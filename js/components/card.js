// Componente reutilizable: construye una tarjeta a partir de una película
export function crearTarjeta(pelicula) {
    const tarjeta = document.createElement('article');
    tarjeta.classList.add('card');

    const imagen = document.createElement('img');
    imagen.src = pelicula.image;
    imagen.alt = `Póster de ${pelicula.title}`;
    imagen.loading = 'lazy';

    const cuerpo = document.createElement('div');
    cuerpo.classList.add('card__cuerpo');

    const titulo = document.createElement('h2');
    titulo.classList.add('card__titulo');
    titulo.textContent = pelicula.title;

    const anio = document.createElement('p');
    anio.classList.add('card__anio');
    anio.textContent = pelicula.release_date;

    cuerpo.append(titulo, anio);
    tarjeta.append(imagen, cuerpo);

    return tarjeta;
}
