/* ========================================
   Calculadora de Porcentaje - Lógica JavaScript
   Tres funciones de cálculo + botones Calcular y Limpiar
   Todo en español, sin dependencias externas
   ======================================== */

/* ---------- Utilidades ---------- */

function mostrarError(id, mensaje) {
    const el = document.getElementById(id);
    el.textContent = mensaje;
    el.classList.add('visible');
}

function ocultarError(id) {
    const el = document.getElementById(id);
    el.textContent = '';
    el.classList.remove('visible');
}

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    el.textContent = mensaje;
    el.classList.add('visible');
}

function ocultarResultado(id) {
    const el = document.getElementById(id);
    el.textContent = '';
    el.classList.remove('visible');
}

function limpiarCamposYMensajes(idsInput, idError, idResultado) {
    idsInput.forEach(function (id) {
        document.getElementById(id).value = '';
    });
    ocultarError(idError);
    ocultarResultado(idResultado);
}

/* ---------- Calculadora 1: ¿Cuánto es X% de Y? ---------- */

function calcular1() {
    const porcentaje = parseFloat(document.getElementById('p1-porcentaje').value);
    const valor = parseFloat(document.getElementById('p1-valor').value);

    ocultarError('p1-error');
    ocultarResultado('p1-resultado');

    if (isNaN(porcentaje) || isNaN(valor)) {
        mostrarError('p1-error', 'Por favor, introduce valores válidos en ambos campos.');
        return;
    }

    const resultado = (porcentaje / 100) * valor;
    mostrarResultado('p1-resultado', porcentaje + '% de ' + valor + ' = ' + resultado);
}

function limpiar1() {
    limpiarCamposYMensajes(['p1-porcentaje', 'p1-valor'], 'p1-error', 'p1-resultado');
}

/* ---------- Calculadora 2: ¿Qué porcentaje es X de Y? ---------- */

function calcular2() {
    const parte = parseFloat(document.getElementById('p2-x').value);
    const total = parseFloat(document.getElementById('p2-y').value);

    ocultarError('p2-error');
    ocultarResultado('p2-resultado');

    if (isNaN(parte) || isNaN(total)) {
        mostrarError('p2-error', 'Por favor, introduce valores válidos en ambos campos.');
        return;
    }

    if (total === 0) {
        mostrarError('p2-error', 'El valor total (Y) no puede ser cero.');
        return;
    }

    const resultado = (parte / total) * 100;
    mostrarResultado('p2-resultado', parte + ' es el ' + resultado.toFixed(2) + '% de ' + total);
}

function limpiar2() {
    limpiarCamposYMensajes(['p2-x', 'p2-y'], 'p2-error', 'p2-resultado');
}

/* ---------- Calculadora 3: Aumento/reducción porcentual de X a Y ---------- */

function calcular3() {
    const inicial = parseFloat(document.getElementById('p3-x').value);
    const final = parseFloat(document.getElementById('p3-y').value);

    ocultarError('p3-error');
    ocultarResultado('p3-resultado');

    if (isNaN(inicial) || isNaN(final)) {
        mostrarError('p3-error', 'Por favor, introduce valores válidos en ambos campos.');
        return;
    }

    if (inicial === 0) {
        mostrarError('p3-error', 'El valor inicial (X) no puede ser cero.');
        return;
    }

    const cambio = ((final - inicial) / inicial) * 100;
    const tipo = cambio >= 0 ? 'aumento' : 'reducción';
    mostrarResultado('p3-resultado', 'De ' + inicial + ' a ' + final + ': ' + tipo + ' porcentual de ' + Math.abs(cambio).toFixed(2) + '%');
}

function limpiar3() {
    limpiarCamposYMensajes(['p3-x', 'p3-y'], 'p3-error', 'p3-resultado');
}

/* ---------- Event listeners ---------- */

document.addEventListener('DOMContentLoaded', function () {
    /* Calculadora 1 */
    document.getElementById('p1-calcular').addEventListener('click', calcular1);
    document.getElementById('p1-limpiar').addEventListener('click', limpiar1);
    document.getElementById('p1-porcentaje').addEventListener('input', calcular1);
    document.getElementById('p1-valor').addEventListener('input', calcular1);

    /* Calculadora 2 */
    document.getElementById('p2-calcular').addEventListener('click', calcular2);
    document.getElementById('p2-limpiar').addEventListener('click', limpiar2);
    document.getElementById('p2-x').addEventListener('input', calcular2);
    document.getElementById('p2-y').addEventListener('input', calcular2);

    /* Calculadora 3 */
    document.getElementById('p3-calcular').addEventListener('click', calcular3);
    document.getElementById('p3-limpiar').addEventListener('click', limpiar3);
    document.getElementById('p3-x').addEventListener('input', calcular3);
    document.getElementById('p3-y').addEventListener('input', calcular3);
});
