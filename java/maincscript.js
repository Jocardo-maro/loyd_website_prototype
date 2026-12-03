
const descricao = document.getElementById("descricao");
const botoes = document.querySelectorAll(".botoes button");

// =========================
// DESCRIÇÕES E TTS
// =========================

const textos = [
    "Conheça os projetos e acesse os fóruns!",
    "Conheça os integrantes da equipe e suas principais funções",
    "Personalize as configurações do site!",
    "Encontre conteúdos e surpresas extras!"
];

const categoriasTTS = [
    "projetos",
    "equipe",
    "configuracoes",
    "extras"
];

let ultimoBotao = null;
let quantidadeHover = 0;

botoes.forEach((botao, index) => {

    botao.addEventListener("mouseenter", function () {

        if (descricao) {
            descricao.textContent = textos[index] || "";
        }

        if (window.LosDevsTTS && categoriasTTS[index]) {
            window.LosDevsTTS.falar(categoriasTTS[index]);
        }

        if (botao === ultimoBotao) {
            quantidadeHover++;
        } else {
            ultimoBotao = botao;
            quantidadeHover = 1;
        }

        if (quantidadeHover === 5) {

            if (window.LosDevsTTS) {
                window.LosDevsTTS.falar("pare");
            }

            quantidadeHover = 0;
            ultimoBotao = null;
        }

    });

    botao.addEventListener("mouseleave", function () {

        if (descricao) {
            descricao.textContent = "";
        }

    });

});


// =========================
// CONTROLE DOS EFEITOS
// =========================

function efeitosDesativados() {

    return localStorage.getItem("losdevs-tirar-efeito") === "true";

}


// =========================
// EFEITO DO BOTÃO PROJETOS
// =========================

const botaoProjetos = botoes[0];

const efeito = document.createElement("div");

efeito.className = "projetos-efeito";
efeito.setAttribute("aria-hidden", "true");

if (efeitosDesativados()) {
    efeito.classList.add("sem-fundo-giratorio");
}

const fundoProjetos = document.createElement("img");

fundoProjetos.src = "../projetoimag/lobackground.png";
fundoProjetos.alt = "";
fundoProjetos.className = "lo-background";

const dispositivoProjetos = document.createElement("img");

dispositivoProjetos.src = "../projetoimag/lodevice.png";
dispositivoProjetos.alt = "";
dispositivoProjetos.className = "lo-device";

efeito.appendChild(fundoProjetos);
efeito.appendChild(dispositivoProjetos);

document.body.appendChild(efeito);

if (botaoProjetos) {

    botaoProjetos.addEventListener("mouseenter", function () {

        efeito.classList.toggle(
            "sem-fundo-giratorio",
            efeitosDesativados()
        );

        efeito.classList.add("ativo");

    });

    botaoProjetos.addEventListener("mouseleave", function () {

        efeito.classList.remove("ativo");

    });

}


// =========================
// EFEITO DO BOTÃO CONFIGURAÇÕES
// =========================

const botaoConfiguracoes = botoes[2];

const efeitoConfiguracoes = document.createElement("div");

efeitoConfiguracoes.className = "configuracoes-efeito";
efeitoConfiguracoes.setAttribute("aria-hidden", "true");

const engrenagem = document.createElement("video");

engrenagem.src = "../gif/gear_turn.mp4";
engrenagem.className = "gear-turn";

engrenagem.muted = true;
engrenagem.loop = true;
engrenagem.playsInline = true;
engrenagem.autoplay = false;
engrenagem.preload = "none";

efeitoConfiguracoes.appendChild(engrenagem);

document.body.appendChild(efeitoConfiguracoes);

if (botaoConfiguracoes) {

    botaoConfiguracoes.addEventListener("mouseenter", function () {

        if (efeitosDesativados()) {

            efeitoConfiguracoes.classList.remove("ativo");
            engrenagem.pause();

            return;
        }

        efeitoConfiguracoes.classList.add("ativo");

        const reproducao = engrenagem.play();

        if (reproducao && typeof reproducao.catch === "function") {
            reproducao.catch(function() {});
        }

    });

    botaoConfiguracoes.addEventListener("mouseleave", function () {

        efeitoConfiguracoes.classList.remove("ativo");
        engrenagem.pause();

    });

}
