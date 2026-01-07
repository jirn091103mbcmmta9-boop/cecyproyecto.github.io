const formulario = document.getElementById("formularioAlumno");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;

    if (edad < 10 || edad > 100) {
        mensaje.textContent = "⚠️ Edad no válida";
        mensaje.style.color = "red";
        return;
    }

    mensaje.textContent = `✅ Gracias ${nombre}, tu formulario fue enviado correctamente`;
    mensaje.style.color = "green";

    formulario.reset();
    
});
