const pesquisa = document.getElementById("pesquisa");
const btnCriar = document.getElementById("btnCriar");
const notas = document.getElementById("notas");
let nota = document.querySelectorAll(".nota");

// array das notas
let listaNotas = []

function mostrarNotas(){
    notas.innerHTML = localStorage.getItem("nota");
}
mostrarNotas();

function renderizarTarefas() {

    let nota = document.createElement("div");
    let textarea = document.createElement("textarea");
    let iconeApagar = document.createElement("img");

    nota.classList.add("nota");
    iconeApagar.src = "assets/images/delete.png";

    notas.appendChild(nota).appendChild(textarea);
    nota.appendChild(iconeApagar);
}

function salvarTarefa(){
    localStorage.setItem("nota", notas.innerHTML);    
}

btnCriar.addEventListener("click", () => {
    renderizarTarefas();    
});

notas.addEventListener("click", (e) => {
    
    if (e.target.tagName === "IMG") {
        e.target.parentElement.remove();
        salvarTarefa();
    }else if (e.target.tagName === "TEXTAREA"){
        nota = document.querySelectorAll(".nota");
        
        nota.forEach(nt => {
            nt.onkeyup = function(){
                console.log(nt);
                
                salvarTarefa();
            }
        });
    }
});

/*function adicionarTarefa(nomeTarefa){

    const tarefa = nomeTarefa.trim();

    if(tarefa === ""){
        alert("Você deve escrever algo!");
        return;
    }

    const novaTarefa = {
        id: Date.now(),
        texto: tarefa,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefa();
    renderizarTarefas();

    inputTarefa.value = "";

}

function salvarTarefa(){
    localStorage.setItem("tarefa", JSON.stringify(tarefas));    
}

function carregaTarefas(){

    const tarefasSalvas = localStorage.getItem("tarefa");

    if (tarefasSalvas) {
        tarefas = JSON.parse(tarefasSalvas);
    }

    renderizarTarefas();
    
}
function renderizarTarefas() {

    listaTarefas.innerHTML = ""

    tarefas.forEach(tarefa => {

        const li = document.createElement("li");
        const span = document.createElement("span");

        li.textContent = tarefa.texto;
        span.textContent = "\u00d7";

        li.dataset.id = tarefa.id;

        if(tarefa.concluida){
            li.classList.add("concluida");
        }

        li.appendChild(span);
        listaTarefas.appendChild(li);
    });
}

carregaTarefas(listaTarefas);

btnCriar.addEventListener("click", () => {
    adicionarTarefa(inputTarefa.value);    
});

inputTarefa.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        adicionarTarefa(inputTarefa.value); 
    }
});

listaTarefas.addEventListener("click", e => {

    const li = e.target.closest("li");

    if(!li){
        return;
    }

    const id = Number(li.dataset.id);

    if(e.target.tagName === "SPAN"){

        tarefas = tarefas.filter(tarefa => tarefa.id !== id);

    }else{

        const tarefa = tarefas.find(tarefa => tarefa.id === id);

        if(tarefa){
            tarefa.concluida = !tarefa.concluida;
        }
        
    }

    salvarTarefa();
    renderizarTarefas();

});*/