
// =========================
// CLASSE SENSOR
// =========================

class Sensor {
    constructor(nome, tipo, valor) {
        this.nome = nome;
        this.tipo = tipo;
        this.valor = Number(valor);
    }

    getStatus() {

        if (this.tipo === "TEMPERATURA") {
            return this.valor > 50 ? "CRÍTICO" : "NORMAL";
        }

        if (this.tipo === "PRESSAO") {
            return this.valor > 100 ? "CRÍTICO" : "NORMAL";
        }

        if (this.tipo === "UMIDADE") {
            return (this.valor < 30 || this.valor > 80)
                ? "CRÍTICO"
                : "NORMAL";
        }

        return "NORMAL";
    }
}

// =========================
// ARRAY PRINCIPAL
// =========================

let sensores = JSON.parse(
    localStorage.getItem("sensores")
) || [];

// =========================
// ELEMENTOS DOM
// =========================

const nomeInput = document.getElementById("nome");
const tipoInput = document.getElementById("tipo");
const valorInput = document.getElementById("valor");

const btnAdicionar =
    document.getElementById("btnAdicionar");

const container =
    document.getElementById("containerSensores");

// =========================
// CHART JS
// =========================

const ctx =
document.getElementById("grafico");

const grafico = new Chart(ctx, {
    type: "bar",

    data: {
        labels: [
            "Temperatura",
            "Pressão",
            "Umidade"
        ],

        datasets: [{
            label: "Média dos Sensores",
            data: [0,0,0]
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

// =========================
// SALVAR LOCALSTORAGE
// =========================

function salvarLocalStorage() {

    localStorage.setItem(
        "sensores",
        JSON.stringify(sensores)
    );

}

// =========================
// ADICIONAR SENSOR
// =========================

function adicionarSensor() {

    const nome =
        nomeInput.value
        .trim()
        .toUpperCase();

    const tipo =
        tipoInput.value
        .trim()
        .toUpperCase();

    const valor =
        Number(valorInput.value);

    if (
        nome === "" ||
        isNaN(valor)
    ) {
        alert("Preencha todos os campos.");
        return;
    }

    const sensor =
        new Sensor(
            nome,
            tipo,
            valor
        );

    sensores.push(sensor);

    salvarLocalStorage();

    renderizarSensores();

    atualizarGrafico();

    nomeInput.value = "";
    valorInput.value = "";

}

// =========================
// RENDERIZAÇÃO
// =========================

function renderizarSensores() {

    container.innerHTML = "";

    sensores.forEach(sensor => {

        const status =
            sensor.getStatus();

        const card =
            document.createElement("div");

        card.classList.add("card");

        if (status === "CRÍTICO") {
            card.classList.add("critico");
        } else {
            card.classList.add("normal");
        }

        let icone = "📡";

        if(sensor.tipo === "TEMPERATURA"){
            icone = "🌡️";
        }

        if(sensor.tipo === "PRESSAO"){
            icone = "⚙️";
        }

        if(sensor.tipo === "UMIDADE"){
            icone = "💧";
        }

        card.innerHTML = `
            <h3>${icone} ${sensor.nome}</h3>

            <p>
                <strong>Tipo:</strong>
                ${sensor.tipo}
            </p>

            <p>
                <strong>Valor:</strong>
                ${sensor.valor}
            </p>

            <span class="
                status
                ${status === "CRÍTICO"
                    ? "status-critico"
                    : "status-normal"}
            ">
                ${status}
            </span>
        `;

        container.appendChild(card);

    });

}

// =========================
// MÉDIAS COM FILTER E REDUCE
// =========================

function atualizarGrafico() {

    const temperaturas =
        sensores.filter(
            s => s.tipo === "TEMPERATURA"
        );

    const pressoes =
        sensores.filter(
            s => s.tipo === "PRESSAO"
        );

    const umidades =
        sensores.filter(
            s => s.tipo === "UMIDADE"
        );

    const mediaTemperatura =
        temperaturas.length > 0
        ? temperaturas.reduce(
            (acc, s) => acc + s.valor,
            0
        ) / temperaturas.length
        : 0;

    const mediaPressao =
        pressoes.length > 0
        ? pressoes.reduce(
            (acc, s) => acc + s.valor,
            0
        ) / pressoes.length
        : 0;

    const mediaUmidade =
        umidades.length > 0
        ? umidades.reduce(
            (acc, s) => acc + s.valor,
            0
        ) / umidades.length
        : 0;

    grafico.data.datasets[0].data = [
        mediaTemperatura,
        mediaPressao,
        mediaUmidade
    ];

    grafico.update();

}

// =========================
// EVENTOS
// =========================

btnAdicionar.onclick =
    adicionarSensor;

// keyup

nomeInput.addEventListener(
    "keyup",
    () => {
        nomeInput.value =
        nomeInput.value.toUpperCase();
    }
);

// blur

nomeInput.addEventListener(
    "blur",
    () => {
        nomeInput.value =
        nomeInput.value.trim();
    }
);

// =========================
// INICIALIZAÇÃO
// =========================

renderizarSensores();
atualizarGrafico();

