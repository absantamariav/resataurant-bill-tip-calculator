import { btnGuardarCliente } from './selectores.js';
import { validarFormulario } from './funciones.js';

btnGuardarCliente.addEventListener('click', iniciarApp);

function iniciarApp() {
    validarFormulario();
}