// variables globales
let amigos = [];

// para obtener los elelmeto  por id  
const $ = (id) => document.getElementById(id);

// validar nombre
function validarNombre(nombre) {
    if (!nombre) {
        alert('Por favor, ingresa un nombre válido');
        return false;
    }
    if (amigos.includes(nombre)) {
        alert('Este nombre ya está en la lista');
        return false;
    }
    return true;
}

// agrega  amigos
function agregarAmigo() {
    const input = $('amigo');
    const nombre = input.value.trim();

    if (!validarNombre(nombre)) {
        input.focus();
        return;
    }

    amigos.push(nombre);
    input.value = '';
    input.focus();

    actualizarListaAmigos();
    limpiarResultado();
}

// actualiza la lista de amigos
function actualizarListaAmigos() {
    const lista = $('listaAmigos');
    lista.innerHTML = '';

    amigos.forEach((amigo, i) => {
        const li = document.createElement('li');
        li.textContent = `${i + 1}. ${amigo}`;
        li.style.cssText = 'padding: 8px 0; border-bottom: 1px solid #ddd;';
        lista.appendChild(li);
    });
}

// sortea amigo secreto
function sortearAmigo() {
    const boton = document.querySelector('.button-draw');

    if (boton.dataset.estado === 'limpiar') {
        limpiarTodo();
        return;
    }

    if (amigos.length < 2) {
        alert('Necesitas al menos 2 amigos para el sorteo');
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    mostrarResultado(amigos[indice]);
    cambiarBoton('Limpiar Todo', '#ff4444', 'limpiar');
}

// muestra resultado 
function mostrarResultado(nombre) {
    const resultado = $('resultado');
    resultado.innerHTML = `
        <li>
            <div style="text-align: center; margin-top: 20px;">
                <p style="font-size: 24px; margin-bottom: 10px;">🎉 ¡El amigo secreto es!</p>
                <p style="font-size: 28px; font-weight: bold; color: #4B69FD;">${nombre}</p>
            </div>
        </li>
    `;
}

// limpia resultado 
const limpiarResultado = () => $('resultado').innerHTML = '';

// limpia todo
function limpiarTodo() {
    if (amigos.length && !confirm('¿Seguro que quieres limpiar la lista?')) return;

    amigos = [];
    actualizarListaAmigos();
    limpiarResultado();

    const input = $('amigo');
    input.value = '';
    input.focus();

    cambiarBoton('Sortear amigo', 'var(--color-button)', 'sortear');
}

// cambia boton dinamicamente 
function cambiarBoton(texto, color, estado) {
    const boton = document.querySelector('.button-draw');
    boton.innerHTML = `<img src="assets/play_circle_outline.png" alt="icono"> ${texto}`;
    boton.style.backgroundColor = color;
    boton.dataset.estado = estado;
}

// eventos de botones
document.addEventListener('DOMContentLoaded', () => {
    const input = $('amigo');
    input.addEventListener('keypress', (e) => e.key === 'Enter' && agregarAmigo());
    input.focus();
});
// subir cambios ahoja