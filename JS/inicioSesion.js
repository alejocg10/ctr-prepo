$(document).ready(function () {
  $("#loginBtn").click(function () {
    let usuarioIngresado = $("#usuario").val().trim();
    let claveIngresada = $("#clave").val().trim();

    let usuarioGuardado = localStorage.getItem("usuario");
    let claveGuardada = localStorage.getItem("clave");

    if (usuarioIngresado === "" || claveIngresada === "") {
      alert("Por favor, completa todos los campos.");
      return;
    }

    if (usuarioIngresado === usuarioGuardado && claveIngresada === claveGuardada) {
      alert("Inicio de sesión exitoso");
      window.location.href = "../index.html";
    } else {
      alert("Usuario o contraseña incorrectos.");
    }
  });
});
