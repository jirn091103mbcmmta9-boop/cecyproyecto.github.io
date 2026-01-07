function mostrarFechaHora() {
    const ahora = new Date();

    const fecha = ahora.toLocaleDateString('es-MX', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });

    const hora = ahora.toLocaleTimeString('es-MX');

    const elemento = document.getElementById("fechaHora");

    if (elemento) {
        elemento.textContent = `📅 ${fecha} | ⏰ ${hora}`;
    }
}

// Mostrar al cargar
mostrarFechaHora();

// Actualizar cada segundo
setInterval(mostrarFechaHora, 1000);
