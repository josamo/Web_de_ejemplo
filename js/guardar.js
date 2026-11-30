let listaUsuarios = [];
let contenido = [];

function agregarUsuario() {
  let usuario = {
    nombre: document.getElementById("nombre").value,
    email: document.getElementById("email").value,
    edad: document.getElementById("edad").value,
  };

  listaUsuarios.push(usuario);

  contenido = JSON.stringify(listaUsuarios, null, 2); //null es para parámetro de filtrado y el 2 para salto linea
  
  document.getElementById("resultado").textContent = contenido;
}

function descargarJSON() {
  
  let enlace = document.createElement("a");
  enlace.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(contenido);
  enlace.download = 'usuarios.json';
  enlace.click();

}
