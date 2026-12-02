(function () {
  "use strict";

  // Elementos do menu lateral
  const barraLateral = document.getElementById("barra-lateral");
  const fundoMenu = document.getElementById("sidebarBackdrop");
  const botaoMenu = document.getElementById("mobileMenuToggle");

  // Fecha o menu e sincroniza o estado acessível do botão.
  function fecharMenu() {
    barraLateral.classList.remove("aberto");
    fundoMenu.hidden = true;
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");
  }

  fundoMenu.addEventListener("click", fecharMenu);
  botaoMenu.addEventListener("click", function () {
    const estaAberto = !barraLateral.classList.contains("aberto");

    barraLateral.classList.toggle("aberto", estaAberto);
    fundoMenu.hidden = !estaAberto;
    botaoMenu.setAttribute("aria-expanded", String(estaAberto));
    botaoMenu.setAttribute(
      "aria-label",
      estaAberto ? "Fechar menu de navegação" : "Abrir menu de navegação",
    );
  });

  barraLateral.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", fecharMenu);
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      fecharMenu();
    }
  });
})();
