// Elementos e filtros do Atlas
const filtros = document.querySelectorAll(".filtro");
const cards = document.querySelectorAll(".atlas-card");

for (const botao of filtros) {
  botao.addEventListener("click", () => {
    const categoria = botao.dataset.filtro;

    for (const card of cards) {
      card.hidden =
        categoria !== "todos" && card.dataset.categoria !== categoria;
    }

    for (const filtro of filtros) {
      const selecionado = filtro === botao;
      filtro.classList.toggle("ativo", selecionado);
      filtro.setAttribute("aria-pressed", String(selecionado));
    }
  });
}
