function printMatrix(n) { // Creamos una función y definimos los parámetros
    for (let i = 0; i < n; i++) { // Bucle que recorre las filas
        let row = ""; // Crear variable para guardar los valores de la fila

        for (let j = 0; j < n; j++) { // Bucle que recorre las columnas
            row = row + "[" + i + "," + j + "] "; // Concatenamos las coordenadas
        }

        console.log(row); // Imprimir la fila construida
    }
}

printMatrix(2); // Llama a la función para crear la escalera con 3 filas