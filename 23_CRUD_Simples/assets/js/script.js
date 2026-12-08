const modal = document.querySelector('.modal-container');
const tbody = document.querySelector('tbody');
const inputNome = document.querySelector('#inputNome');
const inputFuncao = document.querySelector('#inputFuncao');
const inputSalario = document.querySelector('#inputSalario');
const btnSalvar = document.querySelector('#btnCadastrar');
const closeModal = document.querySelector('#close');

let itens;
let id;

// abre a modal e verifica se é editando... por padrão não edita, exceto se vir true
function abrirModal(edit = false, index = 0) {

    modal.classList.add('active');

    fecharModal();

    if (edit) {
        inputNome.value = itens[index].nome
        inputFuncao.value = itens[index].funcao
        inputSalario.value = itens[index].salario
        id = index;
    } else {
        inputNome.value = ''
        inputFuncao.value = ''
        inputSalario.value = ''
    }
  
}

function fecharModal(){
    
    // verifica o clique fora da modal e o botão Esc para fechar a modal
    modal.addEventListener("click", e => {
        if (e.target.className.indexOf('modal-container') !== -1) {
            modal.classList.remove('active');
        }
    });

    document.addEventListener("keydown", e => {
        if(e.key === "Escape"){
            modal.classList.remove('active');
        }
    });

    closeModal.addEventListener("click", e => {
        modal.classList.remove('active');
    });
}

function Editar(index) {

    abrirModal(true, index)
}

function Deletar(index) {

    itens.splice(index, 1);
    setItensBD();
    carregaItens();
}

function Inserir(item, index) {

    const formatarSalario = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    // cria, define e coloca a tr no tbody
    let tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${item.nome}</td>
        <td>${item.funcao}</td>
        <td>${formatarSalario.format(item.salario)}</td>
        <td class="acao">
            <button onclick="Editar(${index})"><i class='fa fa-pencil-square-o' ></i></button>
        </td>
        <td class="acao">
            <button onclick="Deletar(${index})"><i class='fa fa-trash-o'></i></button>
        </td>`;

    tbody.appendChild(tr);
}

btnSalvar.addEventListener("click", e => {
  
    if (inputNome.value == '' || inputFuncao.value == '' || inputSalario.value == '') {
        return;
    }

    e.preventDefault();

    if (id !== undefined) {
        
        itens[id].nome = inputNome.value;
        itens[id].funcao = inputFuncao.value;
        itens[id].salario = inputSalario.value;
    } else {
        itens.push({
            'nome': inputNome.value, 
            'funcao': inputFuncao.value, 
            'salario': inputSalario.value
        });
    }

    setItensBD();

    modal.classList.remove('active');
    carregaItens();
    id = undefined;
})

// carrega os itens do localStorage
function carregaItens() {

    itens = getItensBD();
    tbody.innerHTML = '';

    itens.forEach((item, index) => {
        Inserir(item, index);
    })

}

// constante que pega o json de dados do localStorage ou cria um array vazio
const getItensBD = () => JSON.parse(localStorage.getItem('dbfunc')) ?? [];
// salva o novo cadastro no localStorage
const setItensBD = () => localStorage.setItem('dbfunc', JSON.stringify(itens));

// carrega tudo
carregaItens();
