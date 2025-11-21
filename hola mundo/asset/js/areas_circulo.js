function calcularAreaCirculo() {
  const r = parseFloat(document.getElementById("radio").value);
  if (isNaN(r)) return document.getElementById("resultadoCirculo").innerText = "Ingresa un número válido";
  const area = Math.PI * Math.pow(r, 2);
  document.getElementById("resultadoCirculo").innerText = "Área: " + area.toFixed(2);
}
