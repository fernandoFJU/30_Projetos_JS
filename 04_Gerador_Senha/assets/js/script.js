const txtSenha = document.getElementById("txtSenha");
const btnGerar = document.getElementById("btnGerar");
const iconCopiarSenha = document.getElementById("iconCopiarSenha");
const alerta = document.getElementById("alerta");

const tamanhoSenha = 12;

const maiusculo = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculo= "abcdefghijklmnopqrstuvwxyz";
const numero= "0123456789";
const simbolos= "!@#$%&*+-?{}()^~[]<>/";

const todosCaracteres = maiusculo + minusculo + numero + simbolos;

txtSenha.value = "";

function gerarSenha(){

    let senha = "";
    senha += maiusculo[Math.floor(Math.random() * maiusculo.length)];
    senha += minusculo[Math.floor(Math.random() * minusculo.length)];
    senha += numero[Math.floor(Math.random() * numero.length)];
    senha += simbolos[Math.floor(Math.random() * simbolos.length)];

    while (tamanhoSenha > senha.length) {
        senha += todosCaracteres[Math.floor(Math.random() * todosCaracteres.length)];
    }
    
    iconCopiarSenha.style.display = "block";
    txtSenha.value = senha;
    
}

async function copiarSenha(texto){

    try {
        
        await navigator.clipboard.writeText(texto);
        mostraAlerta(true);

    } catch (error) {
        mostraAlerta(false);
    }   
    
    console.log(texto);
    
}

function mostraAlerta(copiou) {
    
    if(copiou){
        alerta.style.backgroundColor = "#9bd3ae";
        alerta.textContent = "Senha copiada!";
    }else{
        alerta.style.backgroundColor = "#d39b9b";
        alerta.textContent = "Falha ao copiar senha.";
    }

    alerta.style.display = "block";

    setTimeout(() => {
        alerta.style.display = "none";
    }, 1500);
}

iconCopiarSenha.addEventListener("click", () => {

    const senha = txtSenha.value;
    copiarSenha(senha);
});
btnGerar.addEventListener("click", gerarSenha);