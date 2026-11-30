function mostrarDireccionRed() {
  document.getElementById("ip").textContent = "192.168.1.0";
}

function mostrarPuertaEnlace() {
  document.getElementById("ip").textContent = "192.168.1.1";
}

function generarIp() {
    let numero_aleatorio;
    numero_aleatorio = Math.random();
    numero_aleatorio = numero_aleatorio * 253;
    numero_aleatorio = Math.floor(numero_aleatorio);
    numero_aleatorio = numero_aleatorio + 2;
    document.getElementById("ip").textContent = "192.168.1." + numero_aleatorio;
}

function mostrarBroadcast() {
  document.getElementById("ip").textContent = "192.168.1.255";
}

function mostrarMascara() {
  document.getElementById("ip").textContent = "255.255.255.0";
}
