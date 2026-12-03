
(function () {

    "use strict";

    // =========================
    // CREDENCIAIS
    // =========================

    const USUARIO_CORRETO = "losdevs";
    const SENHA_CORRETA = "losdevs123";

    // =========================
    // ELEMENTOS
    // =========================

    const formulario = document.getElementById("loginForm");

    const campoUsuario = document.getElementById("username");
    const campoSenha = document.getElementById("password");

    const imagemLoyd = document.getElementById("loydguard");
    const mensagem = document.getElementById("loginMessage");
    const botao = document.getElementById("loginButton");

    let autenticado = false;

    // =========================
    // TROCAR IMAGEM DO LOYD
    // =========================

    function trocarLoyd(imagem) {

        imagemLoyd.style.opacity = "0";

        setTimeout(() => {

            imagemLoyd.onload = function () {
                imagemLoyd.style.opacity = "1";
            };

            imagemLoyd.onerror = function () {
                imagemLoyd.style.opacity = "1";
                console.error("Não foi possível carregar:", imagem);
            };

            imagemLoyd.src = `../gif/${imagem}.png`;

            if (imagemLoyd.complete && imagemLoyd.naturalWidth > 0) {
                imagemLoyd.style.opacity = "1";
            }

        }, 200);

    }

    // =========================
    // ENVIAR LOGIN
    // =========================

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        if (autenticado) {
            return;
        }

        const usuario = campoUsuario.value;
        const senha = campoSenha.value;

        // =========================
        // ACESSO AUTORIZADO
        // =========================

        if (
            usuario === USUARIO_CORRETO &&
            senha === SENHA_CORRETA
        ) {

            autenticado = true;

            mensagem.style.color = "#8cff9b";
            mensagem.textContent = "ACESSO AUTORIZADO.";

            botao.disabled = true;
            botao.textContent = "ACESSO LIBERADO";

            campoUsuario.disabled = true;
            campoSenha.disabled = true;

            trocarLoyd("loydpass");

            setTimeout(() => {

                document.body.classList.add("saindo");

                setTimeout(() => {

                    window.location.href = "./mainsc.html";

                }, 900);

            }, 1100);

        }

        // =========================
        // ACESSO NEGADO
        // =========================

        else {

            mensagem.style.color = "#ff7777";
            mensagem.textContent = "ACESSO NEGADO.";

            trocarLoyd("loyddeny");

            campoSenha.value = "";
            campoSenha.focus();

        }

    });

})();
