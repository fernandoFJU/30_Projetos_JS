const toastbox = document.getElementById("toastbox");
const botoes = document.querySelectorAll(".btn");

const notificacoes = {
    sucesso: {
        mensagem: "<i class='fa fa-check-circle' aria-hidden='true'></i> Enviado com Sucesso",
        classe: "sucesso"
    },
    erro: {
        mensagem: "<i class='fa fa-times-circle' aria-hidden='true'></i> Erro ao Enviar",
        classe: "erro"
    },
    invalido: {
        mensagem: "<i class='fa fa-exclamation-circle' aria-hidden='true'></i> Envio Inválido",
        classe: "invalido"
    }
};

function mostraToast(tipo){

    const notificacao = notificacoes[tipo];

    if(!notificacao) return;

    criaToast(notificacao);
}

function criaToast(notificacao){

    const toast = document.createElement("div");
    toast.classList.add("toast", notificacao.classe);
    toast.innerHTML = notificacao.mensagem;
    toastbox.appendChild(toast);

    setTimeout(() => {
        toast.remove()
    }, 5000);
}

botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
        const tipo = botao.dataset.control;
        mostraToast(tipo);
        
    })
});