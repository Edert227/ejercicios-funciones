function calcularAreaTriangulo() {
  const b = parseFloat(document.getElementById("base").value);
  const h = parseFloat(document.getElementById("altura").value);
  if (isNaN(b) || isNaN(h)) return document.getElementById("resultadoTriangulo").innerText = "Ingresa valores válidos";
  const area = (b * h) / 2;
  document.getElementById("resultadoTriangulo").innerText = "Área: " + area.toFixed(2);
}
