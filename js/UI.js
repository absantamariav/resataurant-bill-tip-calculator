export default class UI {
    mostrarAlerta(mensaje) {
        const existeAlerta = document.querySelector('.invalid-feedback');
        if (!existeAlerta) {
            const alerta = document.createElement('DIV');
            alerta.classList.add('invalid-feedback', 'd-block', 'text-center');
            alerta.textContent = mensaje;
            document.querySelector('.modal-body form').appendChild(alerta);
            setTimeout(() => {
                alerta.remove();
            }, 2000);
        }
    }

    mostrarSecciones() {
        const seccionesOcultas = document.querySelectorAll('.d-none');
        seccionesOcultas.forEach(seccion => seccion.classList.remove('d-none'));
    }

    mostrarPlatillos(platillos, categorias, agregarPlatillo) {
        const contenido = document.querySelector('#platillos .contenido');

        platillos.forEach(platillo => {
            const row = document.createElement('DIV');
            row.classList.add('row', 'border-top');

            const nombre = document.createElement('DIV');
            nombre.classList.add('col-md-4', 'py-3');
            nombre.textContent = platillo.nombre;

            const precio = document.createElement('DIV');
            precio.classList.add('col-md-3', 'py-3', 'fw-bold');
            precio.textContent = `$${platillo.precio}`;

            const categoria = document.createElement('DIV');
            categoria.classList.add('col-md-3', 'py-3');
            categoria.textContent = categorias[platillo.categoria];

            const inputCantidad = document.createElement('INPUT');
            inputCantidad.type = 'number';
            inputCantidad.min = 0;
            inputCantidad.value = 0;
            inputCantidad.id = `producto-${platillo.id}`;
            inputCantidad.classList.add('form-control');
            inputCantidad.onchange = function () {
                const cantidad = parseInt(inputCantidad.value);
                agregarPlatillo({ ...platillo, cantidad });
            }

            const agregar = document.createElement('DIV');
            agregar.classList.add('col-md-2', 'py-3');
            agregar.appendChild(inputCantidad);

            row.appendChild(nombre);
            row.appendChild(precio);
            row.appendChild(categoria);
            row.appendChild(agregar);

            contenido.appendChild(row);
        })
    }
}