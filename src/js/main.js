document.addEventListener('DOMContentLoaded', () => {
    const btnReportar = document.getElementById('btnReportar');
    const inicioView = document.getElementById('inicio-view');
    const appContainer = document.getElementById('app-container');

    // Cargar datos de localStorage
    let baches = JSON.parse(localStorage.getItem('baches_oax')) || [];

    // Función para renderizar la lista en el inicio
    const renderListaInicio = () => {
        const listaHTML = baches.length > 0 
            ? baches.slice(-3).reverse().map(b => `
                <div class="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center mb-3">
                    <div>
                        <p class="text-[10px] font-black text-gray-400 uppercase">${b.fecha}</p>
                        <p class="font-bold text-gray-700">Bache ID: #${b.id.toString().slice(-4)}</p>
                    </div>
                    <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        b.urgencia === 'Crítico' ? 'bg-red-100 text-red-600' : 
                        b.urgencia === 'Moderado' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'
                    }">${b.urgencia}</span>
                </div>
            `).join('')
            : '<p class="text-center text-gray-400 text-sm italic py-4">No hay reportes recientes en esta zona.</p>';

        // Insertar el dashboard debajo del botón en la pantalla de inicio
        const dashboard = document.createElement('div');
        dashboard.className = "mt-10 w-full max-w-sm mx-auto";
        dashboard.innerHTML = `
            <h3 class="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4 ml-1 text-center">Reportes Recientes</h3>
            ${listaHTML}
        `;
        inicioView.appendChild(dashboard);
    };

    const renderFormulario = () => {
        inicioView.classList.add('hidden');
        appContainer.innerHTML = `
            <div class="max-w-md mx-auto animate-fade-in">
                <button id="btnVolver" class="text-blue-700 font-bold mb-6 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
                    </svg>
                    Volver
                </button>

                <div class="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
                    <h2 class="text-2xl font-black text-gray-800 mb-6 text-center">Nuevo Reporte</h2>
                    <form id="formBache" class="space-y-4">
                        <div id="mapa-baches" class="bg-gray-100 border border-gray-200" style="height: 200px; width: 100%; border-radius: 1rem;"></div>
                        <div>
                            <label class="text-[10px] font-black uppercase text-gray-400 ml-1">Urgencia</label>
                            <select id="severidad" class="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-orange-500">
                                <option value="Leve">🟢 Leve</option>
                                <option value="Moderado" selected>🟡 Moderado</option>
                                <option value="Crítico">🔴 Crítico</option>
                            </select>
                        </div>
                        <button type="submit" class="w-full bg-blue-800 text-white py-4 rounded-2xl font-bold shadow-lg mt-4">ENVIAR REPORTE</button>
                    </form>
                </div>
            </div>
        `;

        document.getElementById('btnVolver').onclick = () => location.reload();
        initUbicacion();

        document.getElementById('formBache').onsubmit = (e) => {
            e.preventDefault();
            const sev = document.getElementById('severidad').value;
            const nuevoBache = { id: Date.now(), fecha: new Date().toLocaleDateString(), urgencia: sev };
            baches.push(nuevoBache);
            localStorage.setItem('baches_oax', JSON.stringify(baches));
            alert("✅ Reporte guardado localmente.");
            location.reload();
        };
    };

    const initUbicacion = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((p) => {
                const map = L.map('mapa-baches').setView([p.coords.latitude, p.coords.longitude], 17);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
                L.marker([p.coords.latitude, p.coords.longitude]).addTo(map);
            }, () => {
                const map = L.map('mapa-baches').setView([17.06542, -96.72365], 13);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
            });
        }
    };

    // Al iniciar, mostramos la lista de reportes actuales
    renderListaInicio();

    if (btnReportar) {
        btnReportar.addEventListener('click', renderFormulario);
    }
});