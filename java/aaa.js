
(function () {

    "use strict";

    // =========================
    // CONFIGURAÇÕES
    // =========================

    const CHAVE_AAA = "losdevs-aaa";
    const SELETORES = ".botoes button, .aaa-alvo";
    const PASTA_IMAGENS = "../triplea/";

    let paginaPronta = false;
    let imagemCentral = null;

    // =========================
    // TEMA
    // =========================

    function obterTema() {
        return document.documentElement.dataset.theme || "night";
    }

    // =========================
    // LIMPAR ELEMENTOS ANTIGOS
    // =========================

    function limparAAA() {

        document.querySelectorAll(".aaa-circulo").forEach(imagem => {
            imagem.remove();
        });

        document.querySelectorAll(".aaa-botao").forEach(elemento => {
            elemento.classList.remove("aaa-botao");
        });

        if (imagemCentral) {
            imagemCentral.remove();
            imagemCentral = null;
        }

    }

    // =========================
    // CÍRCULOS DOS ELEMENTOS
    // =========================

    function aplicarCirculos() {

        const tema = obterTema();
        const sufixo = tema === "day" ? "d" : "n";

        const circulos = [
            `circle1${sufixo}.png`,
            `circle2${sufixo}.png`,
            `circle3${sufixo}.png`
        ];

        const alvos = document.querySelectorAll(SELETORES);

        alvos.forEach(elemento => {

            elemento.classList.add("aaa-botao");

            const sorteio = Math.floor(
                Math.random() * circulos.length
            );

            const imagem = document.createElement("img");

            imagem.src = PASTA_IMAGENS + circulos[sorteio];
            imagem.className = "aaa-circulo";
            imagem.alt = "";
            imagem.setAttribute("aria-hidden", "true");

            elemento.appendChild(imagem);

        });

    }

    // =========================
    // IMAGEM CENTRAL / SPRAYS
    // =========================

    function aplicarImagemCentral() {

        const tema = obterTema();

        const imagensComuns = tema === "day"
            ? [
                "lostmecrapd.png",
                "smile1d.png",
                "arrow1d.png"
            ]
            : [
                "lostmecrapn.png",
                "smile1n.png",
                "arrow1n.png",
                "arrow2n.png"
            ];

        const imagensRaras = [
            "eye1nd.png",
            "billynd.png"
        ];

        // PROBABILIDADES ORIGINAIS PRESERVADAS:
        // 5 ocorrências de cada imagem comum
        // 1 ocorrência de cada imagem rara

        const opcoes = [
            ...imagensComuns,
            ...imagensComuns,
            ...imagensComuns,
            ...imagensComuns,
            ...imagensComuns,
            ...imagensRaras
        ];

        const imagemEscolhida =
            opcoes[Math.floor(Math.random() * opcoes.length)];

        imagemCentral = document.createElement("img");

        imagemCentral.src = PASTA_IMAGENS + imagemEscolhida;
        imagemCentral.className = "aaa-central";
        imagemCentral.alt = "";
        imagemCentral.setAttribute("aria-hidden", "true");

        document.body.appendChild(imagemCentral);

    }

    // =========================
    // ATUALIZAR MODO AAA
    // =========================

    function atualizarAAA() {

        const ativo = localStorage.getItem(CHAVE_AAA) === "true";

        document.documentElement.classList.toggle(
            "modo-aaa",
            ativo
        );

        limparAAA();

        if (!ativo || !paginaPronta) {
            return;
        }

        aplicarCirculos();
        aplicarImagemCentral();

    }

    // =========================
    // INICIALIZAÇÃO
    // =========================

    function iniciarAAA() {

        paginaPronta = true;
        atualizarAAA();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarAAA,
            { once: true }
        );

    } else {

        iniciarAAA();

    }

    // =========================
    // OBSERVAR ALTERAÇÕES
    // =========================

    const observador = new MutationObserver(() => {

        atualizarAAA();

    });

    observador.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "data-theme"]
    });

    // Compatibilidade com eventos personalizados

    window.addEventListener("losdevs:aaa-alterado", atualizarAAA);
    window.addEventListener("losdevs:tema-alterado", atualizarAAA);

    // Atualização caso o estado mude em outra aba

    window.addEventListener("storage", evento => {

        if (evento.key === CHAVE_AAA) {
            atualizarAAA();
        }

    });

})();
