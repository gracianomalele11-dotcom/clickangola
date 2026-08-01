// Aguarda a página carregar
document.addEventListener("DOMContentLoaded", function () {

    // Relógio
    const relogio = document.createElement("p");
    relogio.style.textAlign = "center";
    relogio.style.fontWeight = "bold";
    document.querySelector("header").appendChild(relogio);

    function atualizarHora() {
        const agora = new Date();
        relogio.textContent = agora.toLocaleString("pt-PT");
    }

    atualizarHora();
    setInterval(atualizarHora, 1000);

    // Campo de pesquisa
    const pesquisa = document.createElement("input");
    pesquisa.type = "text";
    pesquisa.placeholder = "Pesquisar artigo...";
    pesquisa.style.width = "80%";
    pesquisa.style.padding = "10px";
    pesquisa.style.margin = "20px";
    pesquisa.style.display = "block";

    document.querySelector("main").prepend(pesquisa);

    pesquisa.addEventListener("keyup", function () {
        const texto = pesquisa.value.toLowerCase();

        document.querySelectorAll("article").forEach(function (artigo) {
            if (artigo.innerText.toLowerCase().includes(texto)) {
                artigo.style.display = "block";
            } else {
                artigo.style.display = "none";
            }
        });
    });

    // Tema escuro
    const botao = document.createElement("button");
    botao.textContent = "🌙 Tema Escuro";
    botao.style.position = "fixed";
    botao.style.bottom = "20px";
    botao.style.right = "20px";
    botao.style.padding = "10px";

    document.body.appendChild(botao);

    botao.onclick = function () {
        document.body.classList.toggle("dark");
    };

});