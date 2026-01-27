// Importar los datos de municipios y departamentos
import { json_Precipitacin_13 } from '../data/Precipitacin_13.js';

// Objetos para almacenar los departamentos y municipios
const departamentosYMunicipios = {};
const municipiosGeoJson = {};

// Procesar los datos de `Precipitacin_13.js` para organizar departamentos y municipios
json_Precipitacin_13.features.forEach((feature) => {
    const departamento = feature.properties.Departamen;
    const municipio = feature.properties.Municipio;
    const coordinates = feature.geometry.coordinates;

    // Almacenar municipios dentro de su departamento correspondiente
    if (!departamentosYMunicipios[departamento]) {
        departamentosYMunicipios[departamento] = [];
    }
    departamentosYMunicipios[departamento].push(municipio);

    // Almacenar coordenadas por municipio
    municipiosGeoJson[municipio] = { coordinates };
});

// Referencias a los elementos del DOM
const departamentoSelect = document.getElementById('department-select');
const municipioSelect = document.getElementById('municipality-select');

// Llenar dinámicamente el selector de departamentos
Object.keys(departamentosYMunicipios).forEach(departamento => {
    const option = document.createElement('option');
    option.value = departamento;
    option.textContent = departamento;
    departamentoSelect.appendChild(option);
});

// Manejar el cambio en el selector de departamentos
departamentoSelect.addEventListener('change', () => {
    const departamentoSeleccionado = departamentoSelect.value;

    // Reiniciar el selector de municipios
    municipioSelect.innerHTML = '<option value="">Seleccione un municipio</option>';
    municipioSelect.disabled = true;

    if (departamentoSeleccionado) {
        // Llenar el selector de municipios según el departamento seleccionado
        const municipios = departamentosYMunicipios[departamentoSeleccionado];
        municipios.forEach(municipio => {
            const option = document.createElement('option');
            option.value = municipio;
            option.textContent = municipio;
            municipioSelect.appendChild(option);
        });
        municipioSelect.disabled = false; // Habilitar el selector de municipios
    }
});

// Manejar el cambio en el selector de municipios para realizar el zoom
municipioSelect.addEventListener('change', () => {
    const municipioSeleccionado = municipioSelect.value;

    if (municipioSeleccionado && municipiosGeoJson[municipioSeleccionado]) {
        const coordinates = municipiosGeoJson[municipioSeleccionado].coordinates;

        // Convertir las coordenadas al formato requerido por Leaflet
        const bounds = L.latLngBounds(
            coordinates[0][0].map(coord => [coord[1], coord[0]])
        );
        map.fitBounds(bounds); // Realizar el zoom al municipio seleccionado
    }
});

// Código relacionado al mapa Leaflet (ejemplo genérico)
var map = L.map('map', {
    zoomControl: true,
    maxZoom: 18,
    minZoom: 1
}).setView([14.634915, -90.506882], 7); // Coordenadas iniciales en Guatemala

// Cargar una capa base de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);
