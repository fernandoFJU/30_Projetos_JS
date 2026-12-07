const pdias = document.getElementById("dias");
const phoras = document.getElementById("horas");
const pminutos = document.getElementById("minutos");
const psegundos = document.getElementById("segundos");
const dataLancamento = new Date("nov 15, 2026 00:00:00").getTime();

const calculaData = setInterval(() => {

    const agora = new Date().getTime();
    const distanciaEntreDatas = dataLancamento - agora;
    const dias = Math.floor(distanciaEntreDatas / (1000 * 60 * 60 * 24));
    const horas = Math.floor(distanciaEntreDatas % (1000 * 60 * 60 * 24) / (1000 *60 * 60));
    const minutos = Math.floor(distanciaEntreDatas % (1000 * 60 * 60) / (1000 * 60));
    const segundos = Math.floor(distanciaEntreDatas % (1000 * 60) / 1000);

    pdias.textContent = String(dias).padStart(2, "0");
    phoras.textContent = String(horas).padStart(2, "0");
    pminutos.textContent = String(minutos).padStart(2, "0");
    psegundos.textContent = String(segundos).padStart(2, "0");
    
    if(distanciaEntreDatas < 0){
        clearInterval(calculaData);
        pdias.textContent = "00";
        phoras.textContent = "00";
        pminutos.textContent = "00";
        psegundos.textContent = "00";
    }
    
}, 1000);