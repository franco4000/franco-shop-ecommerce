function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("http://localhost:8080/api/usuarios/login", {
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

            if (!data || !data.id) {
                document.getElementById("error").style.display = "block";
                return;
            }

            localStorage.setItem("usuario", JSON.stringify(data));
            window.location.href = "/";
        })
        .catch(error => {
            console.log(error);
            document.getElementById("error").style.display = "block";
        });
}