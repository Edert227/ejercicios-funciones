function calcularAreaRombo() {
    const D = parseFloat(document.getElementById("rombo_D").value);
    const d = parseFloat(document.getElementById("rombo_d").value);
    if (isNaN(D) || isNaN(d)) return document.getElementById("resultadoRombo").innerText = "Ingresa valores válidos";
    const area = (D * d) / 2;
    document.getElementById("resultadoRombo").innerText = "Área: " + area.toFixed(2);
}
