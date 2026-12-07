const txtPergunta = document.getElementById("pergunta");
const placar = document.getElementById("placar");
const boxAlternativas = document.getElementById("boxAlternativas");
const btnAvancar = document.getElementById("btnAvancar");

const perguntas = [
    {
        pergunta: "Qual o maior país do mundo?",
        alternativas: [
            {texto: "Brasil", correto: false},
            {texto: "Rússia", correto: true},
            {texto: "Estados Unidos", correto: false},
            {texto: "Canadá", correto: false}
        ]
    },
    {
        pergunta: "Qual o maior animal que existe?",
        alternativas: [
            {texto: "Tubarão", correto: false},
            {texto: "Elefante", correto: false},
            {texto: "Baleia", correto: true},
            {texto: "Girafa", correto: false}
        ]
    },
    {
        pergunta: "Qual a população mundial?",
        alternativas: [
            {texto: "8 milhões", correto: false},
            {texto: "8 Bilhões", correto: true},
            {texto: "7 milhões", correto: false},
            {texto: "7 bilhões", correto: false}
        ]
    },
    {
        pergunta: "Quem descobriu a América?",
        alternativas: [
            {texto: "Pedro Álvarez Cabral", correto: false},
            {texto: "Donald Trump", correto: false},
            {texto: "Cristóvão Colombo", correto: true},
            {texto: "Pedro Váz de Caminha", correto: false}
        ],
    }
];

const estadoJogo = {
    perguntaAtual: 0,
    pontuacao: 0,
    respondeu: false
}

// Inicia ou reinicia o quiz
function iniciaQuizz() {

    estadoJogo.perguntaAtual = 0;
    estadoJogo.pontuacao = 0;
    estadoJogo.respondeu = false;
    
    btnAvancar.textContent = "Avançar";
    btnAvancar.style.display = "none";

    mostrarPergunta();
}

// mostra a pergunta atual
function mostrarPergunta() {

    // limpa a tela
    resetState();

    // aqui, a pergunta que o cara tá é igual ao "indice da pergunta"
    const perguntaAtual = perguntas[estadoJogo.perguntaAtual];
    const numeroPergunta = estadoJogo.perguntaAtual + 1;

    // atualiza o texto da pergunta com o conteúdo da variavel das perguntas
    txtPergunta.textContent = `${numeroPergunta}. ${perguntaAtual.pergunta}`;

    // para cada alternativa em perguntas cria uma alternativa na tela
    perguntaAtual.alternativas.forEach((alternativa, indice) => {
        criarAlternativa(alternativa, indice);
    });
}

// cria uma alternativa
function criarAlternativa(alternativa, indice) {

    const li = document.createElement("li");

    // atualiza a <li> com o texto da alternativa vinda de perguntas
    li.textContent = alternativa.texto;

    // guardar a posição da alternativa
    li.dataset.indice = indice;

    li.addEventListener("click", selecionarResposta);

    // coloca a li dento do box de alternativas
    boxAlternativas.appendChild(li);
}

// limpa o estado da pergunta
function resetState() {

    boxAlternativas.innerHTML = "";
    btnAvancar.style.display = "none";
}

// processa a resposta
function selecionarResposta(e) {

    // se o cara já respondeu, sai
    if (estadoJogo.respondeu) {
        return;
    }

    estadoJogo.respondeu = true;

    // guarda o indice da alternativa selecionada
    const indiceSelecionado = Number(e.target.dataset.indice);
    
    // recupera o indice da pergunta atual
    const perguntaAtual = perguntas[estadoJogo.perguntaAtual];
    
    // pega literalmente a alternativa que o cara selecionou
    const alternativaSelecionada = perguntaAtual.alternativas[indiceSelecionado];
    
    // verifica se a alternativa selecionada está correta = true
    if(alternativaSelecionada.correto){

        // se sim, adiciona a classe correta e adiciona 1 à pontuação
        e.target.classList.add("correta");

        estadoJogo.pontuacao++;
    }else{

        e.target.classList.add("incorreta");
    }

    mostrarRespostaCorreta();

    btnAvancar.style.display = "block";
    
}

// Mostra qual era a resposta correta
function mostrarRespostaCorreta() {

    const perguntaAtual = perguntas[estadoJogo.perguntaAtual];
    
    // cria um array das <li>
    Array.from(boxAlternativas.children).forEach((li, indice) => {

        // guarda todas as alternativas
        const alternativa = perguntaAtual.alternativas[indice];
        
        // e verifica se esta correta... se sim adiciona a classe correta
        if (alternativa.correto) {
            li.classList.add("correta");
        }
        // desabilita as <li> para evitar clique
        li.classList.add("disabled");
    });
}

// mostra o placar
function mostrarPlacar() {

    resetState();
    txtPergunta.textContent = `Você acertou ${estadoJogo.pontuacao} de ${perguntas.length}!`;
    btnAvancar.textContent = "Jogar Novamente";
    btnAvancar.style.display = "block";
}

// avança a próxima pergunta
function proximaPergunta() {

    estadoJogo.perguntaAtual++;
    estadoJogo.respondeu = false;

    if(estadoJogo.perguntaAtual < perguntas.length){
        mostrarPergunta()
    }else{
        mostrarPlacar();
    }
}

// controle do botão
btnAvancar.addEventListener("click", () => {

    if(estadoJogo.perguntaAtual < perguntas.length){
        proximaPergunta();
    } else{
        iniciaQuizz();
    }
});

// inicia o jogo
iniciaQuizz();