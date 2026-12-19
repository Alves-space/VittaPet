
// ===== MENU MOBILE =====

const botaoMenu = document.querySelector("#menu-toggle");
const navegacao = document.querySelector("header nav");

botaoMenu.addEventListener("click", () => {
    const menuAberto = navegacao.classList.toggle("ativo");

    botaoMenu.setAttribute("aria-expanded", menuAberto);

    if (menuAberto) {
        botaoMenu.setAttribute("aria-label", "Fechar menu");
        botaoMenu.textContent = "✕";
    } else {
        botaoMenu.setAttribute("aria-label", "Abrir menu");
        botaoMenu.textContent = "☰";
    }
});

// ===== FECHAR MENU AO CLICAR EM UM LINK =====

const linksMenu = document.querySelectorAll("header nav a");

linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
        navegacao.classList.remove("ativo");

        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
        botaoMenu.textContent = "☰";
    });
});
