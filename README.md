# Requisitos Módulo Viajes - El Reto del Analista Ágil

## Requisitos No Funcionales
- **Seguridad:** Cifrado de datos de extremo a extremo y protección contra robo de información.
- **Rendimiento / Escalabilidad:** El sistema debe soportar una carga de al menos 1,000 usuarios activos realizando peticiones concurrentes simultáneamente sin presentar degradación o congelamiento en el servicio.

---

## US-01: Visualización de Viajes Cercanos en Tiempo Real
- **COMO:** Chofer de la aplicación.
- **QUIERO:** Ver los viajes disponibles más cercanos a mi ubicación actual en tiempo real.
- **PARA:** Aceptar solicitudes de servicios de manera rápida y eficiente.

### Criterios bajo Gherkin
- **DADO:** Que el chofer ha iniciado sesión correctamente, tiene activa la geolocalización por GPS y se encuentra en estado "Disponible".
- **CUANDO:** Un cliente en un radio menor a 5 kilómetros solicita un servicio de transporte.
- **ENTONCES:** El sistema muestra en el mapa del chofer la alerta del viaje disponible en tiempo real.

---

## US-02: Optimización de Rutas de Viaje Aceptadas
- **COMO:** Chofer de la aplicación.
- **QUIERO:** Que el sistema me muestre la ruta de navegación más corta una vez que acepte un servicio.
- **PARA:** Reducir los tiempos de traslado del pasajero y optimizar el consumo de combustible.

### Criterios bajo Gherkin
- **DADO:** Que el chofer acaba de presionar el botón "Aceptar viaje" para un servicio asignado.
- **CUANDO:** El sistema procesa la ubicación de origen y el destino final del pasajero.
- **ENTONCES:** El navegador integrado de la aplicación traza y despliega en pantalla la ruta con menor tráfico y kilometraje disponible.
