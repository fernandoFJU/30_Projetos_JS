const erroNome = document.getElementById("erroNome");
const erroTelefone = document.getElementById("erroTelefone");
const inputTelefone = document.getElementById("telefone");
const erroEmail = document.getElementById("erroEmail");
const erroMensagem = document.getElementById("erroMensagem");
const erroEnvio = document.getElementById("erroEnvio");

function validaNome(){

    const nome = document.getElementById("nome").value;

    if (nome.trim() === 0) {
        erroNome.textContent = "Nome é obrigatório";
        return false;
    }

    if (!nome.match(/^[\p{L}]+(?:\s[\p{L}]+)+$/u)) {
        erroNome.textContent = "Nome deve ser completo";
        return false;
    }

    erroNome.innerHTML = "<i class='fa fa-check-circle'></i>";
    return true;
}

function validaTelefone(){

    const telefone = document.getElementById("telefone").value;

    if (telefone.trim() === 0) {
        erroTelefone.textContent = "Telefone é obrigatório";
        return false;
    }

    const telefoneLimpo = telefone.replace(/\D/g, "");

    if (!/^\d{11}$/.test(telefoneLimpo)) {
        erroTelefone.textContent = "Telefone deve ser completo";
        return false;
    }

    erroTelefone.innerHTML = "<i class='fa fa-check-circle'></i>";
    return true;
}

function mascaraTelefone(numero){

    numero = numero.replace(/\D/g, "");
    numero = numero.substring(0, 11);

    if (numero.length > 7) {
        numero = numero.replace(
            /^(\d{2})(\d{5})(\d{0,4})$/,
            "($1) $2-$3"
        );
    } else if (numero.length > 2) {
        numero = numero.replace(
            /^(\d{2})(\d{0,5})$/,
            "($1) $2"
        );
    } else if (numero.length > 0) {
        numero = numero.replace(/^(\d{0,2})$/, "($1");
    }

    return numero;
}

inputTelefone.addEventListener("input", () => {
    inputTelefone.value = mascaraTelefone(inputTelefone.value);
});

function validaEmail(){

    const email = document.getElementById("email").value;

    if (email.trim() === 0) {
        erroEmail.textContent = "Email é obrigatório";
        return false;
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        erroEmail.textContent = "Email inválido";
        return false;
    }

    erroEmail.innerHTML = "<i class='fa fa-check-circle'></i>";
    return true;
}

function validaMensagem(){

    const mensagem = document.getElementById("mensagem").value;
    const required = 30;
    const restante = required - mensagem.length;


    if (restante > 0) {
        erroMensagem.textContent = `A mensagem deve ter no mínimo ${required} caracteres.`;
        return false;
    }
    
    if (mensagem.trim() === 0) {
        erroMensagem.textContent = "Email é obrigatório";
        return false;
    }

    erroMensagem.innerHTML = "<i class='fa fa-check-circle'></i>";
    return true;
}

function validaFormulario(event){

    if (!validaNome() || !validaEmail() || !validaTelefone() || !validaMensagem()) {

        event.preventDefault();
        erroEnvio.style.display = "block";
        erroEnvio.textContent = `Corrija os erros e tente novamente.`;

        setTimeout(() => {
            erroEnvio.style.display = "none";
        }, 2000)
        return false;
    }

    return true;
}