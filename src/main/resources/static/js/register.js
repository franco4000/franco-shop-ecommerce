/* =========================
   REGISTRO
========================= */

function register() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    document.getElementById("mensaje").style.display = "none";

    if (password !== confirmPassword) {

        document.getElementById("mensaje").className = "text-danger mt-3";
        document.getElementById("mensaje").innerText = "Las contraseñas no coinciden.";
        document.getElementById("mensaje").style.display = "block";

        return;
    }

    fetch("http://localhost:8080/api/usuarios/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    })
        .then(response => response.json())
        .then(data => {

            if (data == null) {

                document.getElementById("mensaje").className = "text-danger mt-3";
                document.getElementById("mensaje").innerText = "Ese usuario ya existe.";
                document.getElementById("mensaje").style.display = "block";
                return;
            }

            document.getElementById("mensaje").className = "text-success mt-3";
            document.getElementById("mensaje").innerText = "Usuario creado correctamente.";
            document.getElementById("mensaje").style.display = "block";

            setTimeout(() => {
                window.location.href = "/login";
            }, 2000);

        })

        .catch(error => {

            console.log(error);

            document.getElementById("mensaje").className = "text-danger mt-3";
            document.getElementById("mensaje").innerText = "Ese usuario ya existe.";
            document.getElementById("mensaje").style.display = "block";

        });

}