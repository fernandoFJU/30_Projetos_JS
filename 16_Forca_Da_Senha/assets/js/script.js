const senha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");
const listaRequisitos = document.querySelectorAll(".box-criterios p");

function verificaRequisitos(valor){

    const requisitos = {
        tamanho: valor.length >= 8,
        maiuscula: /[A-Z]/.test(valor),
        minuscula: /[a-z]/.test(valor),
        numero: /\d/.test(valor),
        simbolo: /[^A-Za-z0-9]/.test(valor)
    };

    return requisitos;
}

function atualizaRequisitos(requisitos) {
    
    listaRequisitos.forEach(item => {

        const chave = item.dataset.requisito;
        const validado = requisitos[chave];
                
        
        if (validado) {
            item.innerHTML = "<i class='fa fa-check-circle'></i>" + item.textContent;
            item.classList.add("validado");
            mensagem.classList.remove("fraca");
            mensagem.classList.add("forte");
        }else{
            item.innerHTML = "<i class='fa fa-circle-o'></i>" + item.textContent;
            item.classList.remove("validado");
            mensagem.classList.remove("forte");
            mensagem.classList.add("fraca");
        }
        
        
    });
}

function validaSenha(valor){

    const requisitos = verificaRequisitos(valor);    

    atualizaRequisitos(requisitos);

    const senhaForte = Object.values(requisitos).every(Boolean);

    if (valor.length === 0) {
        mensagem.textContent = "Aguardando";
        mensagem.className = "";
        return;
    }

    if (senhaForte) {
        mensagem.textContent = "Forte";
        mensagem.className = "forte";
    }else{
        mensagem.textContent = "Fraca";
        mensagem.className = "fraca";
    }
}

senha.addEventListener("input", () => {
    validaSenha(senha.value)
});
