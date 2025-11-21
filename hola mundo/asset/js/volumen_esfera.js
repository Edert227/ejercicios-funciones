function calcularVolEsfera() {
    const r = parseFloat(document.getElementById("radio").value);
    if (isNaN(r)) return document.getElementById("resultadoEsfera").innerText = "Ingresa un valor válido";
    const volumen = (4 / 3) * Math.PI * Math.pow(r, 3);
    document.getElementById("resultadoEsfera").innerText = "Volumen: " + volumen.toFixed(2);
}
