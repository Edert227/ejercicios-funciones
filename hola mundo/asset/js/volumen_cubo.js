function calcularVolCubo() {
    const lado = parseFloat(document.getElementById("lado").value);
    if (isNaN(lado)) return document.getElementById("resultadoCubo").innerText = "Ingresa un valor válido";
    const volumen = Math.pow(lado, 3);
    document.getElementById("resultadoCubo").innerText = "Volumen: " + volumen.toFixed(2);
}
