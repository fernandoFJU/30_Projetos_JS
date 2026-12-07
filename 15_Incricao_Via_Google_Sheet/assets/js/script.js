const formulario = document.getElementById("formulario");
const txtObrigado = document.getElementById("txtObrigado");
const idSheet = "1zWXODnZrU7z92fOOnuPbIKAzEhSbDgZ_p3CkFs1y7Yg";

const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbzZC7zkOOcy6JyBB1BXvpzsnbeU3Mh3BowHkUdRO47prKyFtt5T35ec3iPaKSY7xCvOcQ/exec";

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nome || !email) {
        txtObrigado.textContent = "Preencha todos os campos.";
        return;
    }

    const dados = new URLSearchParams();
    dados.append("nome", nome);
    dados.append("email", email);
    
    try {
        await fetch(URL_SCRIPT, {
            method: "POST",
            mode: "no-cors",
            body: dados
        });

        txtObrigado.innerHTML = "Obrigado por ser inscrever! <span>Aguarde as novidades.</span>";
        formulario.reset();

    } catch (erro) {
        txtObrigado.textContent = "Não foi possível enviar. Tente novamente.";
        console.error(erro);
    }
});