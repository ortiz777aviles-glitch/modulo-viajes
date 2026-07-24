const TASA_DEDUCCION = 0.15;
const CUOTA_FIJA_SV = 13;

function calcularImpuesto(salarioBase, montoBonificacion, codigoPais) {
    const deduccion = montoBonificacion * TASA_DEDUCCION;
    let salarioNeto = salarioBase - deduccion;
    
    if (codigoPais === "SV") {
        salarioNeto += CUOTA_FIJA_SV;
    }
    
    return salarioNeto;
}

function manejarCalculo() {
    const salarioBaseInput = document.getElementById("salarioBase").value;
    const montoBonificacionInput = document.getElementById("montoBonificacion").value;
    const codigoPais = document.getElementById("codigoPais").value;
    const resultadoContainer = document.getElementById("resultadoContainer");

    const salarioBase = parseFloat(salarioBaseInput);
    const montoBonificacion = parseFloat(montoBonificacionInput);

    // Validaciones
    if (isNaN(salarioBase) || salarioBase < 0 || salarioBaseInput.trim() === "") {
        mostrarError("Por favor ingresa un salario base válido (mayor o igual a 0)");
        return;
    }

    if (isNaN(montoBonificacion) || montoBonificacion < 0 || montoBonificacionInput.trim() === "") {
        mostrarError("Por favor ingresa un monto de bonificación válido (mayor o igual a 0)");
        return;
    }

    const salarioNeto = calcularImpuesto(salarioBase, montoBonificacion, codigoPais);
    const deduccion = montoBonificacion * TASA_DEDUCCION;

    // Renderizado visual estructurado
    let desgloseHTML = `
        <div class="result-header">
            <span class="result-title"><i class="fa-solid fa-circle-check"></i> Salario Neto Estimado</span>
        </div>
        <div class="total-amount">$${salarioNeto.toFixed(2)}</div>
        <div class="breakdown">
            <div class="breakdown-row">
                <span class="label">Salario Base:</span>
                <strong>$${salarioBase.toFixed(2)}</strong>
            </div>
            <div class="breakdown-row">
                <span class="label">Bonificación:</span>
                <strong>+$${montoBonificacion.toFixed(2)}</strong>
            </div>
            <div class="breakdown-row">
                <span class="label">Deducción (15%):</span>
                <strong>-$${deduccion.toFixed(2)}</strong>
            </div>
    `;

    if (codigoPais === "SV") {
        desgloseHTML += `
            <div class="breakdown-row">
                <span class="label">Cuota Fija SV:</span>
                <strong>+$${CUOTA_FIJA_SV.toFixed(2)}</strong>
            </div>
        `;
    }

    desgloseHTML += `</div>`;

    resultadoContainer.className = "result-container success";
    resultadoContainer.innerHTML = desgloseHTML;
}

function mostrarError(mensaje) {
    const resultadoContainer = document.getElementById("resultadoContainer");
    resultadoContainer.className = "result-container error";
    resultadoContainer.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${mensaje}`;
}

// Permitir calcular con la tecla Enter
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        manejarCalculo();
    }
});