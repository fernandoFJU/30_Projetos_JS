const imgBox = document.querySelector(".img-box");
const imgSobreposta = document.querySelector(".img-sobreposta");
const imgOriginal = document.getElementById("imgOriginal");
const slider = document.getElementById("slider");

imgOriginal.style.width = imgBox.offsetWidth + "px";

const espacoRestante = imgBox.offsetLeft;



imgBox.addEventListener("mousemove", (e) => {

    const tamanhoBox = `${e.pageX - espacoRestante}px`;
    imgSobreposta.style.width = tamanhoBox;
    slider.style.left = tamanhoBox;
    
    
})