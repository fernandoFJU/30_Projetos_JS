const texto = document.getElementById("texto");
const btnGerar = document.getElementById("btnGerar");
const erro = document.getElementById("erro");
const imagemQR = document.getElementById("imagemQR");


async function consultaAPI() {

    if(texto.value.trim() == ""){
        erro.textContent = "Digite o texto ou URL!";
        return;
    }
    
    const URL = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(texto.value.trim())}`;
    const resposta = await fetch(URL);

    if(!resposta.ok){
        throw new Error("Erro na API");
    }

    return await resposta.blob();
    
}

async function renderizarImagem(){
    
    try{
        const data = await consultaAPI();

        imagemQR.src = URL.createObjectURL(data);
        imagemQR.style.display = "block";
        erro.textContent = "";

    }catch (erro){
        console.log(erro);
        erro.textContent = "Não foi possível gerar o QR Code.";
    }
}

btnGerar.addEventListener("click", renderizarImagem);
document.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        renderizarImagem(); 
    }
});