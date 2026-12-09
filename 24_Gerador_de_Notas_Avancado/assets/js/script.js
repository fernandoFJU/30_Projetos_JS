const body = document.getElementsByTagName("body");
const modal = document.getElementById("modalNota");
const inputNota = document.getElementById("inputNota");
const inputConteudoNota = document.getElementById("inputConteudoNota");
const formNota = document.getElementById("formNota");
const containerNotas = document.getElementById("containerNotas");
const modalTitulo = document.getElementById("modalTitulo");
const btnMudarTema = document.getElementById("btnMudarTema");
let notas = [];
let idNotaEditavel = null;


function abrirModalNota(idNota = null){

    if (idNota) {
        const notaAtual = notas.find(nota => nota.id == idNota);
        idNotaEditavel = idNota;
        modalTitulo.textContent = "Editar nota";
        
        inputNota.value = notaAtual.titulo;
        inputConteudoNota.value = notaAtual.conteudo;
    }else{
        idNotaEditavel = null;
        modalTitulo.textContent = "Adicionar Nova Nota";
        inputNota.value = "";
        inputConteudoNota.value = "";
    }

    document.body.classList.add("overlay");
    modal.showModal();
    // inputNota.focus();
}
function fecharModalNota(){

    document.body.classList.remove("overlay");
    modal.close();
}

function salvarNota(){

    const titulo = inputNota.value.trim();
    const conteudo = inputConteudoNota.value.trim();
    
    if(idNotaEditavel){

        const indexNota = notas.findIndex(nota => nota.id == idNotaEditavel);
        notas[indexNota] = {
            ...notas[indexNota],
            titulo: titulo,
            conteudo: conteudo
        }
    }else{
        
        notas.unshift({
            id: geraId(),
            titulo: titulo,
            conteudo: conteudo
        });
    }

    fecharModalNota();
    gravarNotas();
    renderizarNotas();
    
}
function geraId(){

    return Date.now().toString();
}
function gravarNotas(){

    localStorage.setItem("notas", JSON.stringify(notas));
}
function carregaNotas() {
    
    const notasSalvas = localStorage.getItem("notas");
    return notas ? JSON.parse(notasSalvas) : [];
}
function excluirNota(idNota) {
    
    notas = notas.filter(nota => nota.id != idNota);
    gravarNotas();
    renderizarNotas();
}

function renderizarNotas() {

    if (notas.length === 0) {
        containerNotas.innerHTML = `
            <div class="nota nota-vazia">
                <div class="nota-header">
                    <h5 class="titulo-nota">Sem notas para mostrar</h5>
                </div>
                <div class="nota-conteudo">
                    <p class="conteudo-nota">Crie sua primeira nota para começar</p>
                    <button id="btnComecar" onclick="abrirModalNota()"><i class="fa fa-plus" aria-hidden="true"></i> Criar Nota</button>
                </div>
            </div>
        `;
        return;
    }

    containerNotas.innerHTML = notas.map(nota => 
        `
        <div class="nota">
            <div class="nota-header">
                <h5 class="titulo-nota">${nota.titulo}</h5>
                <div>
                    <button class="btn-fechar" onclick="abrirModalNota(${nota.id})"><i class="fa fa-pencil" aria-hidden="true"></i></button>
                    <button class="btn-fechar" onclick="excluirNota(${nota.id})"><i class="fa fa-trash-o" aria-hidden="true"></i></button>
                </div>
            </div>
            <div class="nota-conteudo">
                <p class="conteudo-nota">${nota.conteudo}</p>
            </div>
        </div>
    `).join("");
    
}

formNota.addEventListener("submit", e => {
    e.preventDefault();
    salvarNota();
    formNota.reset();
    fecharModalNota();
});
document.addEventListener("keydown", e => {
    if(e.key === "Escape"){
        fecharModalNota();
    }
});
modal.addEventListener("click", e => {
    if(e.target === modal){
        fecharModalNota();
    }
});
btnMudarTema.addEventListener("click", e => {
    document.body.classList.toggle("dark-mode");
});

notas = carregaNotas();
renderizarNotas();