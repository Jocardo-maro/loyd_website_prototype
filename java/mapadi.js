
const mapa = document.getElementById("mapaInterativo");
const nomeBioma = document.getElementById("nomeBioma");
const textoBioma = document.getElementById("textoBioma");

const camadas = document.querySelectorAll(".camada-bioma");

const TAMANHO_MAPA = 1280;

// =========================
// INFORMAÇÕES DOS BIOMAS
// =========================

const biomas = {
    picos: { nome: "Picos Nevados", descricao: "o ponto mais alto da ilha, uma boa hora para praticar seu fôlego e a sua tolerância ao frio, mas se ligue, não haverá leveza aqui, nem pense..." },
    cavernas: { nome: "Cavernas", descricao: "quem sabe o que pode estar escondido por essas cavernas misteriosas, quem as escavou? e quem pode estar lá dentro? você vai descobrir sozinho, mas tome cuidado para não se perder" },
    fungos: { nome: "Conglomerado Fúngico", descricao: "se sente observado? exposto? talvez... espionado? ótimo! significa que seus sensos estão em dia" },
    reino: { nome: "Complexo Abelhudo", descricao: "um feudo reinado por abelhas, o que será que há de especial lá dentro?" },
    floresta: { nome: "Floresta profunda", descricao: "uma zona misteriosa, tome cuidado, não se sabe ao certo o que aconteceu aqui, e com certeza mantenha o cuidado dobrado de noite..." },
    selva: { nome: "Selva", descricao: "a selva é vasta, fique alerta, lobos e javalís estão à espreita, ou talvez mais que apenas eles..." },
    praia: { nome: "Praia", descricao: "o ponto inicial, onde os piratas acordam depois de tudo, aqui fica o navio que será construído, e talvez, algumas bases se você tiver vontade" }
};

// =========================
// ORDEM DE IDENTIFICAÇÃO
// =========================

// Cavernas tem prioridade sobre Picos.

const ordemDeteccao = [
    "cavernas",
    "picos",
    "fungos",
    "reino",
    "floresta",
    "selva",
    "praia"
];

// =========================
// PREPARAÇÃO DAS MÁSCARAS
// =========================

const mascaras = {};

const canvas = document.createElement("canvas");
canvas.width = TAMANHO_MAPA;
canvas.height = TAMANHO_MAPA;

const contexto = canvas.getContext("2d", {
    willReadFrequently: true
});

function prepararMascara(imagem, bioma) {

    return new Promise((resolve, reject) => {

        if (imagem.complete && imagem.naturalWidth > 0) {
            processar();
        } else {
            imagem.addEventListener("load", processar, { once: true });
            imagem.addEventListener("error", reject, { once: true });
        }

        function processar() {

            try {

                contexto.clearRect(
                    0, 0, TAMANHO_MAPA, TAMANHO_MAPA
                );

                contexto.drawImage(
                    imagem, 0, 0, TAMANHO_MAPA, TAMANHO_MAPA
                );

                mascaras[bioma] = contexto.getImageData(
                    0, 0, TAMANHO_MAPA, TAMANHO_MAPA
                );

                resolve();

            } catch (erro) {

                console.error(
                    `Erro ao preparar a máscara de ${bioma}:`,
                    erro
                );

                reject(erro);

            }
        }
    });
}

// =========================
// IDENTIFICAÇÃO DO BIOMA
// =========================

function identificarBioma(x, y) {

    const pixelX = Math.floor(x);
    const pixelY = Math.floor(y);

    if (
        pixelX < 0 ||
        pixelY < 0 ||
        pixelX >= TAMANHO_MAPA ||
        pixelY >= TAMANHO_MAPA
    ) {
        return null;
    }

    const indice = (
        pixelY * TAMANHO_MAPA + pixelX
    ) * 4;

    // Percorre os biomas respeitando a prioridade definida.

    for (const bioma of ordemDeteccao) {

        const mascara = mascaras[bioma];

        if (!mascara) continue;

        const transparencia = mascara.data[indice + 3];

        if (transparencia > 20) {
            return bioma;
        }
    }

    return null;
}

// =========================
// ATUALIZAÇÃO DA DESCRIÇÃO
// =========================

let biomaAtual = null;

function atualizarBioma(bioma) {

    if (bioma === biomaAtual) return;

    biomaAtual = bioma;

    camadas.forEach(camada => {

        camada.classList.toggle(
            "ativo",
            camada.dataset.bioma === bioma
        );

    });

    if (!bioma) {

        nomeBioma.textContent = "";
        textoBioma.textContent = "";

        return;
    }

    nomeBioma.textContent = biomas[bioma].nome;
    textoBioma.textContent = biomas[bioma].descricao;
}

// =========================
// MOVIMENTO DO MOUSE
// =========================

mapa.addEventListener("mousemove", function(event) {

    const retangulo = mapa.getBoundingClientRect();

    const x = (
        (event.clientX - retangulo.left) /
        retangulo.width
    ) * TAMANHO_MAPA;

    const y = (
        (event.clientY - retangulo.top) /
        retangulo.height
    ) * TAMANHO_MAPA;

    const bioma = identificarBioma(x, y);

    atualizarBioma(bioma);
});

// =========================
// SAÍDA DO MOUSE
// =========================

mapa.addEventListener("mouseleave", function() {
    atualizarBioma(null);
});

// =========================
// INICIALIZAÇÃO
// =========================

async function iniciarMapa() {

    try {

        const carregamentos = [];

        camadas.forEach(camada => {

            carregamentos.push(
                prepararMascara(
                    camada,
                    camada.dataset.bioma
                )
            );

        });

        await Promise.all(carregamentos);

        console.log("Mapa interativo carregado!");

    } catch (erro) {

        console.error(
            "Não foi possível carregar todas as camadas do mapa.",
            erro
        );

    }
}

iniciarMapa();
