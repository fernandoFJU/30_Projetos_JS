const itens = document.querySelectorAll(".item");
const right = document.getElementById("right");
const left = document.getElementById("left");

let itemSelecionado = null;

itens.forEach(item => {
    item.addEventListener("dragstart", (e) => {
        itemSelecionado = e.target;
    });
});

right.addEventListener("dragover", (e) => {
    e.preventDefault();
});
left.addEventListener("dragover", (e) => {
    e.preventDefault();
});


right.addEventListener("drop", (e) => {
    e.preventDefault();

    if (itemSelecionado) {
        right.appendChild(itemSelecionado);
        itemSelecionado = null;
    }
});


left.addEventListener("drop", (e) => {
    e.preventDefault();
    
    if (itemSelecionado) {
        left.appendChild(itemSelecionado);
        itemSelecionado = null;
    }
});