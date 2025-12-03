function generarNombreUsuario(e) {   
  console.log("Generando nombre de usuario...");
    e.preventDefault();
    let nombre = document.getElementById('primerNombre');
    let apellido = document.getElementById('apellido');
    let numeroAleatorio = Math.floor(Math.random() * 90) + 10;

    let inicial = nombre.value.charAt(0).toLowerCase();
    let primerasTresLetrasApellido = apellido.value.slice(0, 3).toLowerCase();
   
    let nombreUsuario = inicial + primerasTresLetrasApellido + numeroAleatorio;
    console.log("Nombre de usuario generado: " + nombreUsuario);

    resultadoUsuario.textContent = nombreUsuario;
    nombre.value = '';
    apellido.value = '';
}
  