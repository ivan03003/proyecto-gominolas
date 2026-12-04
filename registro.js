// Registra usuarios y valida sus datos.
//Captura sus datos y verifican que las contraseñas sean correctas.ivan

const formularioRegistro = document.getElementById("registroForm");

formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellidoP = document.getElementById("apellidoP").value.trim();
    const apellidoM = document.getElementById("apellidoM").value.trim();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    if (password !== confirmar) {
        alert("Passwords do not match.");
        return;
    }

    if (password.length < 8) {
        alert("The password must be at least 8 characters long.");
        return;
    }

    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    const existe = usuarios.some(usuario =>
        usuario.control === control
    );

    if (existe) {
        alert("The student ID is already registered.");
        return;
    }

    const nuevoUsuario = {
        nombre: nombre,
        apellidoP: apellidoP,
        apellidoM: apellidoM,
        control: control,
        password: password
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("User registered successfully!");

    window.location.href = "login.html";
});
