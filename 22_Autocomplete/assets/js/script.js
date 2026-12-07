const boxResultados = document.getElementById("boxResultados");
const inputPesquisa = document.getElementById("inputPesquisa");

const palavrasDisponiveis = [
    "Brasil",
    "Alemanha",
    "Inglaterra",
    "Portugal",
    "Argentina"
];


inputPesquisa.addEventListener("keyup", e => {
    
    let resultado = [];
    let termo = inputPesquisa.value.trim();

    if (termo.length) {

        resultado = palavrasDisponiveis.filter((palavra) => {
            return palavra.toLocaleLowerCase().includes(termo.toLocaleLowerCase());
        })

        renderizarRespostas(resultado);
        if(!resultado.length){
            boxResultados.innerHTML = "";
        }
    }
});

function renderizarRespostas(resultado){

    const conteudo = resultado.map((lista) => {
        return `<li onclick="selecionaInput(this)">${lista}</li>`;
    });

    boxResultados.innerHTML = `<ul>${conteudo.join("")}</ul>`;
}

function selecionaInput(lista){
    inputPesquisa.value = lista.innerHTML;
    boxResultados.innerHTML = "";
}