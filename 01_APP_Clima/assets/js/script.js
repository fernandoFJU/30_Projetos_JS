const temperatura = document.getElementById("temperatura");
const cidade = document.getElementById("cidade");
const umidade = document.getElementById("umidade");
const vento = document.getElementById("vento");
const inputCidade = document.getElementById("nomeCidade");
const btnBuscar = document.getElementById("btnBuscar");
const climaIcone = document.getElementById("climaIcone");
const clima = document.getElementById("clima");
const erro = document.getElementById("erro");
const sensacao = document.getElementById("sensacao");
const minMax = document.getElementById("minMax");

const API_KEY = "902fb483e96f151a50ad313cf8962f74";
const API_URL = "https://api.openweathermap.org/data/2.5/weather"

// consultar API
async function consultaAPI(localizacao) {

    const url = `${API_URL}?units=metric&q=${encodeURIComponent(localizacao)}&appid=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Cidade não encontrada");
    }

    return await response.json();

}

// atualizar campos
function atualizarCampos(data) {
    cidade.textContent = data.name;
    temperatura.textContent = `${Math.floor(data.main.temp)}°`;
    umidade.textContent = `${data.main.humidity}%`;
    vento.textContent = `${data.wind.speed} km/h`;
    sensacao.textContent = `Sensação térmica: ${Math.floor(data.main.feels_like)}°`;
    minMax.textContent = `Min: ${Math.floor(data.main.temp_min)}° / Máx: ${Math.floor(data.main.temp_max)}°`;

    climaIcone.src = `assets/images/${data.weather[0].main}.png`;
    climaIcone.alt = data.weather[0].description;

    clima.classList.remove("hidden");
    erro.classList.add("hidden");
}

// mostrar erros
function mostrarErro() {
    clima.classList.add("hidden");
    erro.classList.remove("hidden");
}

async function buscarClima() {
    const localizacao = inputCidade.value.trim();

    if (!localizacao) {
        mostrarErro();
        return;
    }

    try {
        const data = await consultaAPI(localizacao);
        atualizarCampos(data);

    } catch (error) {
        console.log(error);
        mostrarErro()
    }
}

btnBuscar.addEventListener("click", buscarClima);
inputCidade.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        buscarClima();
    }
});
