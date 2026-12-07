
const inputData = document.getElementById("txtData");
const resultado = document.getElementById("resultado");

inputData.max = obterDataAtual();

function obterDataAtual() {
    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

function calcularIdade() {
    if (!inputData.value) {
        resultado.textContent = "Por favor, selecione sua data de nascimento!";
        return;
    }

    const [anoNasc, mesNasc, diaNasc] = inputData.value.split("-").map(Number);

    const hoje = new Date();

    let anoAtual = hoje.getFullYear();
    let mesAtual = hoje.getMonth() + 1;
    let diaAtual = hoje.getDate();

    let anos = anoAtual - anoNasc;
    let meses = mesAtual - mesNasc;
    let dias = diaAtual - diaNasc;

    if (dias < 0) {
        meses--;

        const diasMesAnterior = new Date(anoAtual, mesAtual - 1, 0).getDate();

        dias += diasMesAnterior;
    }

    if (meses < 0) {
        anos--;
        meses += 12;
    }

    resultado.textContent = `Você tem ${anos} anos, ${meses} meses e ${dias} dias.`;
}
