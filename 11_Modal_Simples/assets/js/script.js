const btnAbreModal = document.getElementById("abreModal");
const modalContainer = document.querySelector(".modal-container");
const modal = document.querySelector(".modal");
const modalClose = document.getElementById("close");

let temporizadorFechamento;


btnAbreModal.addEventListener("click", abrirModal);
modalClose.addEventListener("click", fecharModal);
modalContainer.addEventListener("click", e => {
    if(e.target === modalContainer){
        fecharModal();
    }
    
})
document.addEventListener("keydown", e => {

    if(e.key === "Escape"){
        fecharModal();
    }
})

function abrirModal(){

    clearTimeout(temporizadorFechamento);

    modalContainer.style.animation = "fadein .5s ";
    modalContainer.style.display = "block";
    
    modal.style.animation = "desce .5s forwards";
}
function fecharModal(){

    if(modalContainer.style.display === "none") return;

    clearTimeout(temporizadorFechamento);

    modal.style.animation = "sobe .8s";
    modalContainer.style.animation = "fadeout .5s forwards";
    
    temporizadorFechamento = setTimeout(() => {
        modalContainer.style.display = "none";
    }, 800);
}