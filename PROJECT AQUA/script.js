
let sidebar = document.getElementById("sidebar");
let button = document.getElementById("menu-toggle");

button.onclick = function() {

    if (sidebar.classList.contains("closed")) {

        sidebar.classList.remove("closed");
        document.body.classList.remove("sidebar-closed");
        button.textContent = "▶";

    } else {

        sidebar.classList.add("closed");
        document.body.classList.add("sidebar-closed");
        button.textContent = "◀";

    }

};