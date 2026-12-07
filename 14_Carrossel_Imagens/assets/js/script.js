const left = document.getElementById("left");
const right = document.getElementById("right");
const carrossel = document.querySelector(".carrossel");

carrossel.addEventListener("wheel", e => {

    e.preventDefault();
    
    carrossel.scrollLeft += e.deltaY * 3;
    carrossel.style.scrollBehavior = "auto";
});

right.addEventListener("click", () => {

    carrossel.style.scrollBehavior = "smooth";
    carrossel.scrollLeft += 900;
});

left.addEventListener("click", () => {

    carrossel.style.scrollBehavior = "smooth";
    carrossel.scrollLeft -= 900;
});