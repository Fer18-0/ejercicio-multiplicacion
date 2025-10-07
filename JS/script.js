const formulario = document.getElementById("calculadora")
const respuesta = document.getElementById("respuesta")


formulario.addEventListener("submit", function(event) {
    event.preventDefault()
    const num1 = parseFloat(document.getElementById("numero1").value)
    const num2 = parseFloat(document.getElementById("numero2").value)
    const resultado = num1 * num2;
    respuesta.innerHTML = "Resultado:" + " " + resultado
});

