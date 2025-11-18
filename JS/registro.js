$(document).ready(function () {
  $("#registroBtn").click(function () {
    let nombre = $("#nombre").val().trim();
    let usuario = $("#usuario").val().trim();
    let correo = $("#correo").val().trim();
    let clave = $("#clave").val().trim();

    if (nombre === "" || usuario === "" || correo === "" || clave === "") {
      alert("Por favor, completa todos los campos.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      alert("Por favor, ingresa un correo electrónico válido.");
      return;
    }

    localStorage.setItem("usuario", usuario);
    localStorage.setItem("clave", clave);

    alert("Registro exitoso. Ahora puedes iniciar sesión.");
    window.location.href = "../HTML/inicioSesion.html";
  });
});
