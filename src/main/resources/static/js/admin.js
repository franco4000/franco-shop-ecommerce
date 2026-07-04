document.addEventListener("DOMContentLoaded", () => {

    fetch("/admin/pedidos/count")
        .then(res => res.json())
        .then(data => {

            document.getElementById("total-pedidos").textContent = data.total;

        });

});