# Análisis de Requisitos - Módulo de Viajes (App de Transporte)

## Requisitos Funcionales
1. El sistema debe permitir a los choferes visualizar las solicitudes de viajes disponibles más cercanas en tiempo real sobre un mapa interactivo.
2. El sistema debe calcular y mostrar la ruta de navegación más óptima y corta al momento de aceptar un servicio.
3. El sistema debe permitir al chofer aceptar o rechazar solicitudes de viajes mediante botones directos en la interfaz.

## Requisitos No Funcionales
1. **Seguridad:** Los datos de ubicación y de los usuarios deben estar protegidos y cifrados de extremo a extremo para evitar el robo de información.
2. **Rendimiento:** El sistema debe ser capaz de soportar hasta 1,000 usuarios activos concurrentes realizando peticiones simultáneas sin presentar congelamientos.
3. **Tiempo de respuesta:** La actualización de las coordenadas de los viajes en tiempo real en el mapa debe tener un retraso (latencia) menor a 2 segundos.

---

## Historia de Usuario 1: Visualización de Viajes Cercanos
* **COMO:** Chofer de la aplicación
* **QUIERO:** Ver los viajes disponibles más cercanos a mi ubicación actual en tiempo real
* **PARA:** Aceptar solicitudes de servicios de manera rápida y eficiente.

### Criterios de Aceptación (Gherkin)
* **DADO:** Que el chofer ha iniciado sesión correctamente, tiene activa la geolocalización por GPS y se encuentra en estado "Disponible".
* **CUANDO:** Un cliente en un radio menor a 5 kilómetros solicita un servicio de transporte.
* **ENTONCES:** El sistema muestra en el mapa del chofer la alerta del viaje disponible en tiempo real.

---

## Historia de Usuario 2: Optimización de Rutas de Viaje
* **COMO:** Chofer de la aplicación
* **QUIERO:** Que el sistema me muestre la ruta de navegación más corta una vez que acepte un servicio
* **PARA:** Reducir los tiempos de traslado del pasajero y optimizar el consumo de combustible.

### Criterios de Aceptación (Gherkin)
* **DADO:** Que el chofer acaba de presionar el botón "Aceptar viaje" para un servicio asignado.
* **CUANDO:** El sistema procesa la ubicación de origen y el destino final del pasajero.
* **ENTONCES:** El navegador integrado de la aplicación traza y despliega en pantalla la ruta con menor tráfico y kilometraje disponible.