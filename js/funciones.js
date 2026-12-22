import { mesa, hora } from './selectores.js';
import { ui, cliente, categorias } from './variables.js'

export function validarFormulario() {
    if (mesa.value === "" || hora.value === "") {
        ui.mostrarAlerta('Todos los campos son obligatorios');
    } else {
        cliente.mesa = mesa.value;
        cliente.hora = hora.value;

        const modalFormulario = document.querySelector('#formulario');
        const modal = bootstrap.Modal.getInstance(modalFormulario);
        modal.hide();

        ui.mostrarSecciones();
        obtenerPlatillos();
    }
}

const obtenerPlatillos = async () => {
    try {
        const url = "http://localhost:3000/platillos";
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error('Error al obtener platillos')
        }

        const platillos = await respuesta.json();
        ui.mostrarPlatillos(platillos, categorias, agregarPlatillo, cliente.pedido);
    } catch (error) {
        console.log(error);

    }
}

function agregarPlatillo(producto) {
    if (producto.cantidad > 0) {
        const existe = cliente.pedido.some(articulo => articulo.id === producto.id);

        if (existe) {
            cliente.pedido = cliente.pedido.map(articulo =>
                articulo.id === producto.id
                    ? { ...articulo, cantidad: producto.cantidad }
                    : articulo
            );
            ui.actualizarResumen(cliente, eliminarPlatillo, calcularSubtotal, calcularPropina)
        } else {
            cliente.pedido = [
                ...cliente.pedido,
                { ...producto }
            ];
            ui.actualizarResumen(cliente, eliminarPlatillo, calcularSubtotal, calcularPropina)
        }
    } else {
        eliminarPlatillo(producto.id);
    }
}

function eliminarPlatillo(idProducto) {
    cliente.pedido = cliente.pedido.filter(articulo => articulo.id !== idProducto);
    cliente.pedido.length
        ? ui.actualizarResumen(cliente, eliminarPlatillo, calcularSubtotal, calcularPropina)
        : ui.mensajePedidoVacio();
}

function calcularSubtotal(articulo) {
    const { cantidad, precio } = articulo;
    return `$ ${cantidad * precio}`;
}

function calcularPropina() {
    const { pedido } = cliente;
    let subtotal = 0;

    pedido.forEach(articulo => {
        subtotal += articulo.cantidad * articulo.precio;
    });

    // Propina
    const radioSeleccionado = document.querySelector('[name="propina"]:checked').value;

    const propina = ((subtotal * parseInt(radioSeleccionado)) / 100);
    const total = propina + subtotal;

    ui.mostrarPropina(subtotal, propina, total);
}