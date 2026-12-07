const iconeMudaTema = document.getElementById("mudaTema");

iconeMudaTema.addEventListener("click", mudarTema);


function mudarTema(){

    document.body.classList.toggle("dark-theme");

    document.body.classList.contains("dark-theme") ? iconeMudaTema.src = "assets/images/sun.png" : iconeMudaTema.src = "assets/images/moon.png";
}
