function calificar() {
    let calificacion = 0;

    const respuestas = {
        p1: "a",
        p2: "a",
        p3: "a"
        // 👉 agrega hasta p20
    };

    for (let pregunta in respuestas) {
        const seleccion = document.querySelector(
            `input[name="${pregunta}"]:checked`
        );

        if (seleccion && seleccion.value === respuestas[pregunta]) {
            calificacion++;
        }
    }

    document.getElementById("resultado").textContent =
        `✅ Tu calificación es: ${calificacion} puntos`;
}
