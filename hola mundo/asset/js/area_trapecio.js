function calcularAreaTrapecio() {
    const B = parseFloat(document.getElementById("trap_B").value);
    const b = parseFloat(document.getElementById("trap_b").value);
    const h = parseFloat(document.getElementById("trap_h").value);
    if (isNaN(B) || isNaN(b) || isNaN(h)) return document.getElementById("resultadoTrapecio").innerText = "Ingresa valores válidos";
    const area = ((B + b) * h) / 2;
    document.getElementById("resultadoTrapecio").innerText = "Área: " + area.toFixed(2);
}
