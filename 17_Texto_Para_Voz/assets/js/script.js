const speech = new SpeechSynthesisUtterance();
const btnOuvir = document.getElementById("btnOuvir");
const opcoes = document.getElementById("opcoes");
const texto = document.getElementById("texto");
let vozes = [];

window.speechSynthesis.onvoiceschanged = () => {

    vozes = window.speechSynthesis.getVoices();
    speech.voice = vozes[0];

    vozes.forEach((voz,i) => {
        opcoes.options[i] = new Option(voz.name, i);
    });
};

opcoes.addEventListener("change", () => {
    speech.voice = vozes[opcoes.value];
})

btnOuvir.addEventListener("click", () => {
    
    speech.text = texto.value;
    window.speechSynthesis.speak(speech);
});
