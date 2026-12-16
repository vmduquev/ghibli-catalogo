// Componente reutilizable: botones de paginación
export function renderizarPaginacion(contenedor, paginaActual, totalPaginas, alCambiarPagina) {
    contenedor.innerHTML = '';

    if (totalPaginas <= 1) return;

    const crearBoton = (texto, pagina, deshabilitado = false, activo = false) => {
        const boton = document.createElement('button');
        boton.textContent = texto;
        boton.disabled = deshabilitado;
        if (activo) {
            boton.classList.add('activo');
            boton.setAttribute('aria-current', 'page');
        }
        boton.addEventListener('click', () => alCambiarPagina(pagina));
        return boton;
    };

    contenedor.append(crearBoton('« Anterior', paginaActual - 1, paginaActual === 1));

    for (let i = 1; i <= totalPaginas; i++) {
        contenedor.append(crearBoton(i, i, false, i === paginaActual));
    }

    contenedor.append(crearBoton('Siguiente »', paginaActual + 1, paginaActual === totalPaginas));
}
