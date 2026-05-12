// 1. Inicializar el mapa centrado en Oaxaca de Juárez
// El zoom en 15 es ideal para ver calles y cuadras claramente
const map = L.map('map', {
    zoomControl: true 
}).setView([17.0732, -96.7266], 15);

// 2. Capa de mapa (Estilo "OpenStreetMap" estándar)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// 3. Colores para los marcadores según la urgencia seleccionada
const coloresUrgencia = {
    'Bajo': '#1fea08',     
    'Moderado': '#d7f916',  
    'Critico': '#ef4444'   
};

// 4. Lógica del formulario de reporte
document.getElementById('reporteForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    // Extraer datos del formulario
    const descripcion = document.getElementById('descripcion').value;
    const urgencia = document.getElementById('urgencia').value;
    
    // Obtener la ubicación central del mapa (simulando ubicación automática)
    const centroMapa = map.getCenter();

    // 5. Crear el "Puntito" (marcador circular) en el mapa
    const marcador = L.circleMarker([centroMapa.lat, centroMapa.lng], {
        radius: 12,
        fillColor: coloresUrgencia[urgencia] || '#3b82f6',
        color: "#ffffff",
        weight: 3,
        opacity: 1,
        fillOpacity: 0.9
    }).addTo(map);

    // Añadir un pequeño popup con la info del reporte
    marcador.bindPopup(`
        <div style="font-family: sans-serif; padding: 5px;">
            <strong style="color: ${coloresUrgencia[urgencia]}">${urgencia.toUpperCase()}</strong><br>
            <p style="margin: 5px 0 0; font-size: 12px;">${descripcion}</p>
        </div>
    `).openPopup();

    // 6. Feedback al usuario y limpieza
    alert("¡Reporte enviado! El bache ha sido registrado en la ubicación mostrada.");
    
    // Reiniciar campos (excepto el mapa)
    this.reset();
});

// Tip para ingenieros: Forzar el re-dibujado si el mapa sale gris
setTimeout(() => {
    map.invalidateSize();
}, 400);