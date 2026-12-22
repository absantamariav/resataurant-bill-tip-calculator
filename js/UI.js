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

    actualizarResumen(cliente, eliminarPlatillo, calcularSubtotal, calcularPropina) {
        this.limpiarHTML();

        const contenido = document.querySelector('#resumen .contenido');

        const resumen = document.createElement('DIV');
        resumen.classList.add('col-md-6', 'card', 'py-5', 'px-3', 'shadow');

        // Mostrar la Mesa
        const mesa = document.createElement('P');
        mesa.textContent = 'Mesa: ';
        mesa.classList.add('fw-bold');

        const mesaSpan = document.createElement('SPAN');
        mesaSpan.textContent = cliente.mesa;
        mesaSpan.classList.add('fw-normal');
        mesa.appendChild(mesaSpan);

        // Hora
        const hora = document.createElement('P');
        hora.textContent = 'Hora: ';
        hora.classList.add('fw-bold');

        const horaSpan = document.createElement('SPAN');
        horaSpan.textContent = cliente.hora;
        horaSpan.classList.add('fw-normal');
        hora.appendChild(horaSpan);

        // Mostrar los platillos Consumidos!
        const heading = document.createElement('H3');
        heading.textContent = 'Platillos Pedidos';
        heading.classList.add('my-4');

        const grupo = document.createElement('UL');
        grupo.classList.add('list-group');

        // Producto pedido
        const { pedido } = cliente;
        pedido.forEach(articulo => {

            const { nombre, cantidad, precio, id } = articulo;

            const lista = document.createElement('LI');
            lista.classList.add('list-group-item');

            const nombreEl = document.createElement('h4');
            nombreEl.classList.add('text-center', 'my-4');
            nombreEl.textContent = nombre;

            const cantidadEl = document.createElement('P');
            cantidadEl.classList.add('fw-bold');
            cantidadEl.textContent = 'Cantidad: ';

            const cantidadValor = document.createElement('SPAN');
            cantidadValor.classList.add('fw-normal');
            cantidadValor.textContent = cantidad;

            const precioEl = document.createElement('P');
            precioEl.classList.add('fw-bold');
            precioEl.textContent = 'Precio: ';

            const precioValor = document.createElement('SPAN');
            precioValor.classList.add('fw-normal');
            precioValor.textContent = `$${precio}`;

            const subtotalEl = document.createElement('P');
            subtotalEl.classList.add('fw-bold');
            subtotalEl.textContent = 'Subtotal: ';

            const subtotalValor = document.createElement('SPAN');
            subtotalValor.classList.add('fw-normal');
            subtotalValor.textContent = calcularSubtotal(articulo);

            // Botón para Eliminar
            const btnEliminar = document.createElement('BUTTON');
            btnEliminar.classList.add('btn', 'btn-danger');
            btnEliminar.textContent = 'Eliminar Pedido';

            // Funcion para eliminar ese contenido
            btnEliminar.onclick = function () {
                eliminarPlatillo(id);
            }

            // Agregar los Labels a sus contenedores
            cantidadEl.appendChild(cantidadValor)
            precioEl.appendChild(precioValor)
            subtotalEl.appendChild(subtotalValor);

            lista.appendChild(nombreEl);
            lista.appendChild(cantidadEl);
            lista.appendChild(precioEl);
            lista.appendChild(subtotalEl);
            lista.appendChild(btnEliminar);

            grupo.appendChild(lista);
        })

        resumen.appendChild(mesa);
        resumen.appendChild(hora);
        resumen.appendChild(heading);
        resumen.appendChild(grupo);

        // agregar al contenido
        contenido.appendChild(resumen)

        // Mostrar Calculadora de Propinas
        this.formularioPropinas(calcularPropina);
    }

    limpiarHTML() {
        const contenido = document.querySelector('#resumen .contenido');
        while (contenido.firstChild) {
            contenido.removeChild(contenido.firstChild);
        }
    }

    mensajePedidoVacio() {
        this.limpiarHTML();
        const contenido = document.querySelector('#resumen .contenido');

        const texto = document.createElement('P');
        texto.classList.add('text-center');
        texto.textContent = 'Añade Productos al Pedido';

        contenido.appendChild(texto);
    }

    formularioPropinas(calcularPropina) {
        const contenido = document.querySelector('#resumen .contenido');

        const formulario = document.createElement('DIV');
        formulario.classList.add('col-md-6', 'formulario');

        const heading = document.createElement('H3');
        heading.classList.add('my-4');
        heading.textContent = 'Propina';

        // Propina 10%
        const checkBox10 = document.createElement('INPUT');
        checkBox10.type = "radio";
        checkBox10.name = 'propina';
        checkBox10.value = "10";
        checkBox10.classList.add('form-check-input');
        checkBox10.onclick = calcularPropina;

        const checkLabel10 = document.createElement('LABEL');
        checkLabel10.textContent = '10%';
        checkLabel10.classList.add('form-check-label');

        const checkDiv10 = document.createElement('DIV');
        checkDiv10.classList.add('form-check');

        checkDiv10.appendChild(checkBox10);
        checkDiv10.appendChild(checkLabel10);

        // Propina 25%
        const checkBox25 = document.createElement('INPUT');
        checkBox25.type = "radio";
        checkBox25.name = 'propina';
        checkBox25.value = "25";
        checkBox25.classList.add('form-check-input');
        checkBox25.onclick = calcularPropina;

        const checkLabel25 = document.createElement('LABEL');
        checkLabel25.textContent = '25%';
        checkLabel25.classList.add('form-check-label');

        const checkDiv25 = document.createElement('DIV');
        checkDiv25.classList.add('form-check');

        checkDiv25.appendChild(checkBox25);
        checkDiv25.appendChild(checkLabel25);

        // Propina 50%
        const checkBox50 = document.createElement('INPUT');
        checkBox50.type = "radio";
        checkBox50.name = 'propina';
        checkBox50.value = "50";
        checkBox50.classList.add('form-check-input');
        checkBox50.onclick = calcularPropina;

        const checkLabel50 = document.createElement('LABEL');
        checkLabel50.textContent = '50%';
        checkLabel50.classList.add('form-check-label');

        const checkDiv50 = document.createElement('DIV');
        checkDiv50.classList.add('form-check');

        checkDiv50.appendChild(checkBox50);
        checkDiv50.appendChild(checkLabel50);

        // Añadirlos a los formularios
        formulario.appendChild(heading);
        formulario.appendChild(checkDiv10);
        formulario.appendChild(checkDiv25);
        formulario.appendChild(checkDiv50);

        contenido.appendChild(formulario);
    }

    mostrarPropina(subtotal, propina, total) {
        const divTotales = document.createElement('DIV');
        divTotales.classList.add('total-pagar');

        // Subtotal
        const subtotalParrafo = document.createElement('P');
        subtotalParrafo.classList.add('fs-3', 'fw-bold', 'mt-5');
        subtotalParrafo.textContent = 'Subtotal Consumo: ';

        const subtotalSpan = document.createElement('SPAN');
        subtotalSpan.classList.add('fw-normal');
        subtotalSpan.textContent = `$${subtotal}`;
        subtotalParrafo.appendChild(subtotalSpan);

        // Propina
        const propinaParrafo = document.createElement('P');
        propinaParrafo.classList.add('fs-3', 'fw-bold');
        propinaParrafo.textContent = 'Propina: ';

        const propinaSpan = document.createElement('SPAN');
        propinaSpan.classList.add('fw-normal');
        propinaSpan.textContent = `$${propina}`;
        propinaParrafo.appendChild(propinaSpan);

        // Total
        const totalParrafo = document.createElement('P');
        totalParrafo.classList.add('fs-3', 'fw-bold');
        totalParrafo.textContent = 'Total a Pagar: ';

        const totalSpan = document.createElement('SPAN');
        totalSpan.classList.add('fw-normal');
        totalSpan.textContent = `$${total}`;

        totalParrafo.appendChild(totalSpan);

        const totalPagarDiv = document.querySelector('.total-pagar');
        if (totalPagarDiv) {
            totalPagarDiv.remove();
        }

        divTotales.appendChild(subtotalParrafo);
        divTotales.appendChild(propinaParrafo);
        divTotales.appendChild(totalParrafo);

        const formulario = document.querySelector('.formulario');
        formulario.appendChild(divTotales);
    }
}