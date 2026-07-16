# Especificación de Requisitos (SRS) - Sistema Inventario

## 1. Alcance y Fronteras del Software

### 1.1 Inclusiones (Lo que SÍ hará el sistema)
- **Registro de Productos:** El sistema permitirá registrar productos con nombre, precio, stock inicial y código de barras.
- **Control de Existencias:** El sistema restará unidades automáticamente de forma estricta al registrarse una salida o venta.
- **Alertas de Stock Bajo:** El sistema emitirá una alerta visual automática e inmediata cuando las existencias de un producto sean iguales o inferiores al límite mínimo configurado por el usuario.
- **Validación de Código de Barras:** El sistema validará que los códigos de barras ingresados pertenezcan al estándar global y, específicamente, identificará o validará el prefijo correspondiente a El Salvador (**741**).

### 1.2 Exclusiones (Fronteras / Fuera de Alcance)
- No se integrará con pasarelas de pago electrónico ni se procesarán transacciones monetarias en esta fase.
- No se realizará facturación electrónica regulada por el Ministerio de Hacienda en esta entrega.

---

## 2. Restricciones Tecnológicas Obligatorias
- **Plataforma Web:** El sistema debe ser una aplicación web compatible con los navegadores modernos (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari) en sus versiones de los últimos 2 años.
- **Motor de Base de Datos:** Se utilizará obligatoriamente **PostgreSQL** (versión 14 o superior) como servidor de base de datos relacional preconfigurado.
- **Entorno de Red:** El sistema operará bajo arquitectura cliente-servidor en la red local de la tienda.

---

## 3. Requisitos de Calidad (IEEE 830)
- **REQ-01 (Seguridad - Validación de Datos):** El sistema **deberá** rechazar cualquier código de barra que no cumpla con la estructura GS1 (EAN-13) y que no inicie con el prefijo de El Salvador (**741**), arrojando un error de validación en un tiempo inferior a 0.5 segundos.
- **REQ-02 (Rendimiento - Alertas):** El motor de base de datos PostgreSQL **deberá** procesar y actualizar los estados de alertas de inventario crítico en un tiempo de respuesta menor a 1.0 segundo tras cada modificación de stock.
- **REQ-03 (Disponibilidad):** La plataforma web **deberá** mantener un tiempo de actividad del 99.9% durante la jornada laboral de la tienda (8:00 AM a 6:00 PM).

---

## 4. Historias de Usuario (Bloque Funcional)

### US-01: Registro de Productos con Código Salvadoreño
* **COMO:** Administrador de la Tienda  
* **QUIERO:** Registrar un nuevo producto validando que su código de barras sea de El Salvador  
* **PARA:** Asegurar que los productos locales estén correctamente codificados en el inventario.

#### Criterios de Aceptación (Gherkin)
* **DADO:** Que el Administrador se encuentra en el formulario web de "Registrar Producto".  
* **CUANDO:** Digite o escanee un código de barras que **no** inicie con el prefijo "741" (El Salvador).  
* **ENTONCES:** El sistema bloquea el registro del producto, resalta el campo en rojo y despliega el mensaje de error: *"Código de barras inválido. Debe corresponder al prefijo de El Salvador (741)"*.

---

### US-02: Alerta de Existencias Mínimas (Stock Bajo)
* **COMO:** Encargado de Compras  
* **QUIERO:** Recibir una notificación automática cuando un producto tenga pocas unidades disponibles  
* **PARA:** Realizar el pedido de reabastecimiento a tiempo y evitar quedar desabastecido.

#### Criterios de Aceptación (Gherkin)
* **DADO:** Que un producto tiene configurado un límite mínimo de existencias de 5 unidades.  
* **CUANDO:** Se realiza una salida del inventario que reduce las existencias de ese producto a 5 unidades o menos.  
* **ENTONCES:** El sistema genera una alerta visual de color amarillo en el panel principal con el texto: *"Alerta: Stock crítico del producto [Nombre_Producto]"*.

---

## 5. Matriz de Trazabilidad

A continuación se presenta la primera fila de la matriz de trazabilidad para asegurar el flujo y cumplimiento del contrato técnico:

| ID Requisito | Historia de Usuario | Componente Código (Propuesto) | ID Test de QA |
| :--- | :--- | :--- | :--- |
| **REQ-01** | US-01 (Registro de Productos) | `barcodeValidator.js` / `ProductController.java` | TC-101 (Validación Prefijo 741) |