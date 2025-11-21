function calcularAreaCometa() {
    const D = parseFloat(document.getElementById("cometa_D").value);
    const d = parseFloat(document.getElementById("cometa_d").value);
    if (isNaN(D) || isNaN(d)) return document.getElementById("resultadoCometa").innerText = "Ingresa valores válidos";
    const area = (D * d) / 2;
    document.getElementById("resultadoCometa").innerText = "Área: " + area.toFixed(2);
}
