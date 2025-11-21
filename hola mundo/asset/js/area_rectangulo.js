function calcularAreaRectangulo() {
    const a = parseFloat(document.getElementById("largo").value);
    const b = parseFloat(document.getElementById("ancho").value);
    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        document.getElementById("resultadoRectangulo").textContent = "Ingrese largo y ancho válidos (>0).";
        return;
    }
    const area = a * b;
    document.getElementById("resultadoRectangulo").textContent = "Área: " + area.toFixed(2);
}
