// Sistema de diseño dinámico con tema de ríos y animaciones

const temaRios = {
    claro: {
        nombre: 'Claro',
        colores: {
            primario: '#0066cc',
            secundario: '#00a86b',
            agua: '#00b4d8',
            tierra: '#8b6914',
            fondo: '#f0f8ff',
            texto: '#1a1a1a',
            borde: '#d0e8f2'
        }
    },
    oscuro: {
        nombre: 'Oscuro',
        colores: {
            primario: '#00d4ff',
            secundario: '#00ff88',
            agua: '#0099cc',
            tierra: '#d4a574',
            fondo: '#0a1929',
            texto: '#e0e0e0',
            borde: '#1a3a52'
        }
    }
};

class TemaRios {
    constructor() {
        this.temaActual = localStorage.getItem('temaRios') || 'claro';
        this.aplicarTema(this.temaActual);
    }

    aplicarTema(nombreTema) {
        const tema = temaRios[nombreTema];
        if (!tema) return;

        this.temaActual = nombreTema;
        localStorage.setItem('temaRios', nombreTema);

        // Aplicar variables CSS
        const root = document.documentElement;
        Object.entries(tema.colores).forEach(([clave, valor]) => {
            root.style.setProperty(`--color-${clave}`, valor);
        });

        // Actualizar atributo en HTML
        document.documentElement.setAttribute('data-tema', nombreTema);
    }

    cambiarTema() {
        const nuevoTema = this.temaActual === 'claro' ? 'oscuro' : 'claro';
        this.aplicarTema(nuevoTema);
    }

    obtenerTemaActual() {
        return this.temaActual;
    }
}

// Inicializar tema globalmente
let tema = null;

document.addEventListener('DOMContentLoaded', () => {
    tema = new TemaRios();

    // Agregar botón de cambio de tema si existe el contenedor
    const toggleBtn = document.getElementById('btn-cambiar-tema');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            tema.cambiarTema();
            const iconoNuevo = tema.obtenerTemaActual() === 'claro' ? '🌙' : '☀️';
            toggleBtn.textContent = iconoNuevo;
        });
    }
});
function calcularHuella() {
    const km = parseFloat(document.getElementById('transporte').value) || 0;
    const carneNivel = parseInt(document.getElementById('carne').value);
    const luzCosto = parseFloat(document.getElementById('luz').value) || 0;

    const total = (km * 0.21) + [0, 20, 50, 90][carneNivel] + (luzCosto * 0.5);

    const resultadoDiv = document.getElementById('resultado');
    document.getElementById('puntos').innerText = total.toFixed(2);
    resultadoDiv.style.display = "block";

    const mensajeP = document.getElementById('mensaje');
    if (total < 150) {
        mensajeP.innerText = "¡Excelente! Huella baja.";
    } else {
        mensajeP.innerText = "Podrías mejorar tus hábitos.";
    }
}
