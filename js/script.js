function procesarDatos() {
    // Uso obligatorio de document.getElementById() para obtener los datos
    let cantidadInput = document.getElementById("cantidad").value;
    let cantidad = parseInt(cantidadInput);
    
    let resultadoDiv = document.getElementById("resultado");
    resultadoDiv.innerHTML = ""; // Limpiar resultados anteriores

    // Inicialización de variables para Fibonacci sin vectores (punto 8.A)
    let a = 0;
    let b = 1;
    let c;

    let contenidoHTML = "<p style='margin-bottom:10px;'>Códigos generados (en rosa los altamente seguros por ser Primos):</p>";

    for (let i = 1; i <= cantidad; i++) {
        let numeroActual;
        
        if (i === 1) {
            numeroActual = a;
        } else if (i === 2) {
            numeroActual = b;
        } else {
            c = a + b;
            a = b;
            b = c;
            numeroActual = c;
        }

        // Verificación de número primo (punto 8.B)
        let contador = 0;
        for (let j = 1; j <= numeroActual; j++) {
            if (numeroActual % j === 0) {
                contador++;
            }
        }

        // Estructurar el diseño del resultado según sea primo o no
        if (contador === 2) {
            contenidoHTML += "<span class='item-secuencia es-primo'>" + numeroActual + " (🔒 Seguro)</span> ";
        } else {
            contenidoHTML += "<span class='item-secuencia'>" + numeroActual + "</span> ";
        }
    }

    // Uso obligatorio de document.getElementById() para mostrar el resultado en la página
    document.getElementById("resultado").innerHTML = contenidoHTML;
}


