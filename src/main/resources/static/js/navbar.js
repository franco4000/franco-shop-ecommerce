/* =========================
   NAVBAR
========================= */

document.addEventListener("DOMContentLoaded", () => {

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    const btnLogin = document.getElementById("btn-login");
    const btnLogout = document.getElementById("btn-logout");
    const usuarioLogueado = document.getElementById("usuario-logueado");

    if (usuario) {

        btnLogin.style.display = "none";
        btnLogout.style.display = "inline-block";

        usuarioLogueado.style.display = "inline";
        usuarioLogueado.innerHTML = "👤 Hola, " + usuario.username;

    }

});

/* =========================
   CERRAR SESIÓN
========================= */
function logout() {

    // Elimina el usuario guardado en el navegador
    localStorage.removeItem("usuario");

    // Redirige a la página principal
    window.location.href = "/";


}