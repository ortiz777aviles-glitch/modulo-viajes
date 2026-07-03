function manejarCalculo() {
    const salarioBase = parseFloat(document.getElementById("salarioBase").value);
    const montoBonificacion = parseFloat(document.getElementById("montoBonificacion").value);
    const codigoPais = document.getElementById("codigoPais").value;
    const resultadoEl = document.getElementById("resultado");
    
    // Validación más específica
    if (isNaN(salarioBase) || salarioBase < 0) {
        resultadoEl.textContent = "❌ Por favor ingresa un salario base válido (mayor o igual a 0)";
        resultadoEl.className = "result error";
        return;
    }
    
    if (isNaN(montoBonificacion) || montoBonificacion < 0) {
        resultadoEl.textContent = "❌ Por favor ingresa un monto de bonificación válido (mayor o igual a 0)";
        resultadoEl.className = "result error";
        return;
    }
    
    const salarioNeto = calcularImpuesto(salarioBase, montoBonificacion, codigoPais);
    
    // Mostrar el desglose del cálculo
    const deduccion = montoBonificacion * TASA_DEDUCCION;
    let mensaje = `✅ Salario neto: $${salarioNeto.toFixed(2)}\n`;
    mensaje += `📊 Desglose:\n`;
    mensaje += `   Salario base: $${salarioBase.toFixed(2)}\n`;
    mensaje += `   Bonificación: $${montoBonificacion.toFixed(2)}\n`;
    mensaje += `   Deducción (15%): -$${deduccion.toFixed(2)}`;
    
    if (codigoPais === "SV") {
        mensaje += `\n   Cuota fija SV: +$${CUOTA_FIJA_SV.toFixed(2)}`;
    }
    
    resultadoEl.textContent = mensaje;
    resultadoEl.className = "result success";
}