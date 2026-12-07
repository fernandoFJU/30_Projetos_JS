const boxResultados = document.getElementById("boxResultados");
const btnMostrarMais = document.getElementById("btnMostrarMais");
const btnPesquisar = document.getElementById("btnPesquisar");
const inputPesquisa = document.getElementById("inputPesquisa");
const formBusca = document.getElementById("formBusca");

const avisoErro = document.createElement("p");
let paginas = 1

async function buscaImagens(palavraChave) {

    const CHAVE_API = "0BVLPS3eEWfuuWGJlx5syWG954dS6FAReQOSnVoQMWM";
    const URL_API = `https://api.unsplash.com/search/photos?page=${paginas}&query=${encodeURIComponent(palavraChave)}&per_page=12&client_id=${CHAVE_API}`;

    const resposta = await fetch(URL_API);

    if(!resposta.ok){

        avisoErro.textContent = "Erro na API";
        boxResultados.appendChild(avisoErro);
        throw new Error("Erro na API");
    }
    
    return await resposta.json();
}

async function renderizarImagens(){

    const pesquisa = inputPesquisa.value.trim();

    if(pesquisa === "" && paginas === 1){
        boxResultados.innerHTML = "";
        avisoErro.textContent = "Pesquise algo.";
        boxResultados.appendChild(avisoErro);
        btnMostrarMais.style.display = "none";
        return;
    }
    
    try{
        const data = await buscaImagens(pesquisa);
        const resultados = data.results;
        
        if(paginas === 1){
            boxResultados.innerHTML = "";
        }
        resultados.map((resultado) => {
            const imagem = document.createElement("img");
            imagem.src = resultado.urls.small;

            const linkImagem = document.createElement("a");
            linkImagem.href = resultado.links.html;
            linkImagem.target = "_blank";

            linkImagem.appendChild(imagem);
            boxResultados.appendChild(linkImagem);
        });

        btnMostrarMais.style.display = "block";
        

    }catch (erro){

        avisoErro.textContent = "Ocorreu algum erro nas imagens";
        boxResultados.appendChild(avisoErro);
        console.log(erro);
        
    }
}

formBusca.addEventListener("submit", e => {
    e.preventDefault();
    paginas = 1;
    renderizarImagens();
})
btnMostrarMais.addEventListener("click", e => {
    paginas++;
    renderizarImagens();
})