const citacao = document.getElementById("citacao");
const nomeAutor = document.getElementById("nomeAutor");
const btnNova = document.getElementById("btnNova");
const btnTweetar = document.getElementById("btnTweetar");


async function consultaAPI() {
    
    const URL = "https://dummyjson.com/quotes/random";
    const resposta = await fetch(URL);
    
    if(!resposta.ok){
        throw new Error("Erro na API");
    }

    return await resposta.json();
    
}

async function traduzirTexto(texto) {

    const URL_TRADUCAO = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|pt-BR`;
    const resposta = await fetch(URL_TRADUCAO);

    if(!resposta.ok){
        throw new Error("Erro ao traduzir frase");
    }

    const dados = await resposta.json();
    return dados.responseData.translatedText;
}

async function renderizarFrase(){
    
    try{
        const data = await consultaAPI();

        const fraseTraduzida = await traduzirTexto(data.quote);
        
        citacao.textContent = fraseTraduzida;
        nomeAutor.textContent = data.author;

    }catch (erro){
        console.log(erro);
        
    }
}

btnNova.addEventListener("click", renderizarFrase);

renderizarFrase()
