function calcularAreaCuadrado() {
    const a = parseFloat(document.getElementById("lado").value);
    if (isNaN(a)) return document.getElementById("resultadoCuadrado").innerText = "Ingresa un valor válido";
    const area = Math.pow(a, 2);
    document.getElementById("resultadoCuadrado").innerText = "Área: " + area.toFixed(2);
}
