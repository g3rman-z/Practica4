function validarFormulario() {

    var nombre    = document.getElementById("nombre").value.trim();
    var matricula = document.getElementById("matricula").value.trim();
    var correo    = document.getElementById("correo").value.trim();

    if (nombre === "") {
        alert("El campo Nombre es obligatorio.");
        return; 
    }

    if (matricula === "") {
        alert("El campo Matrícula es obligatorio.");
        return;
    }

    if (correo === "") {
        alert("El campo Correo Electrónico es obligatorio.");
        return;
    }

    
    var contieneNumeros = /[0-9]/;
    if (contieneNumeros.test(nombre)) {
        alert("El nombre no puede contener números. Por favor corrígelo.");
        return;
    }

    
    var formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatoCorreo.test(correo)) {
        alert("El correo electrónico no tiene un formato válido. Ejemplo: nombre@correo.com");
        return;
    }

    
    alert("¡Registro enviado correctamente! Bienvenido, " + nombre + ".");
}


function limpiarFormulario() {

    
    document.getElementById("nombre").value       = "";
    document.getElementById("apellido").value     = "";
    document.getElementById("matricula").value    = "";
    document.getElementById("correo").value       = "";
    document.getElementById("edad").value         = "";
    document.getElementById("comentarios").value  = "";

    document.getElementById("carrera").selectedIndex = 0;

    var radios = document.getElementsByName("sexo");
    for (var i = 0; i < radios.length; i++) {
        radios[i].checked = false;
    }

    var checkboxes = document.getElementsByName("pasatiempos");
    for (var j = 0; j < checkboxes.length; j++) {
        checkboxes[j].checked = false;
    }

    alert("El formulario ha sido limpiado.");
}
