function calcularVolParalelepipedo() {
    const l = parseFloat(document.getElementById("pp_l").value);
    const b = parseFloat(document.getElementById("pp_b").value);
    const h = parseFloat(document.getElementById("pp_h").value);
    if (isNaN(l) || isNaN(b) || isNaN(h)) return document.getElementById("resultadoParalelepipedo").innerText = "Ingresa valores válidos";
    const volumen = l * b * h;
    document.getElementById("resultadoParalelepipedo").innerText = "Volumen: " + volumen.toFixed(2);
}
