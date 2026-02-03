const botaoEntrar = document.querySelector('button');
const inputUsuario = document.getElementById('username');
const inputSenha = document.getElementById('password');

botaoEntrar.addEventListener('click', () => {
    const usuario = inputUsuario.value.trim();
    const senha = inputSenha.value.trim();

    if (usuario === "" || senha === "") {
        alert("Por favor, preencha todos os campos antes de continuar.");
    } else {

        window.location.href = "src/pages/home/home.html";
    }
});