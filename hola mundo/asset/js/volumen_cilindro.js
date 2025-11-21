function calcularVolCilindro() {
    const r = parseFloat(document.getElementById("radio").value);
    const h = parseFloat(document.getElementById("altura").value);
    if (isNaN(r) || isNaN(h)) return document.getElementById("resultadoCilindro").innerText = "Ingresa valores válidos";
    const volumen = Math.PI * Math.pow(r, 2) * h;
    document.getElementById("resultadoCilindro").innerText = "Volumen: " + volumen.toFixed(2);
}
