function calcularVolCono() {
    const r = parseFloat(document.getElementById("radio").value);
    const h = parseFloat(document.getElementById("altura").value);
    if (isNaN(r) || isNaN(h)) return document.getElementById("resultadoCono").innerText = "Ingresa valores válidos";
    const volumen = (1 / 3) * Math.PI * Math.pow(r, 2) * h;
    document.getElementById("resultadoCono").innerText = "Volumen: " + volumen.toFixed(2);
}
