// Dados: período|disciplina|núcleo|código
const disciplinas = `
1|Matemática para Ciências Agrárias|FB|1
1|Biologia Celular|FB|2
1|Metodologia Científica|FB|3
1|Sociologia Aplicada|FB|4
1|Zoologia Geral|FB|5
1|Desenho Técnico|PE|6
1|Química Geral|FB|7
2|Física para Ciências Agrárias|FB|8
2|Topografia|FS|9
2|Estatística Básica|FB|10
2|Gênese e Classificação do Solo|FE|11
2|Morfologia Vegetal e Botânica Sistemática|FE|12
2|Anatomia Vegetal|FS|13
2|Química Orgânica|FB|14
3|Meteorologia Agrícola e Bioclimatologia|FS|15
3|Geoprocessamento e Georreferenciamento|FS|16
3|Fisiologia Vegetal|FS|17
3|Entomologia Agrícola|FE|18
3|Bioquímica|FB|19
3|Microbiologia Geral|FS|20
3|Química Analítica|FB|21
4|Sensoriamento Remoto Aplicado|FS|22
4|Estatística Experimental|FE|23
4|Fertilidade do Solo|FS|24
4|Alimentação e Nutrição Animal|FE|25
4|Fitopatologia I|FE|26
4|Construções Rurais|FS|27
4|Nutrição Mineral de Plantas|FS|28
4|Microbiologia do Solo|FE|29
5|Mecanização Agrícola|FS|30
5|Plantas Daninhas|FE|31
5|Adubos e Adubações|FS|32
5|Genética na Agropecuária|FB|33
5|Fitopatologia II|FE|34
5|Avicultura|FS|35
5|Olericultura|FS|36
6|Hidráulica e Irrigação|FS|37
6|Agricultura de Precisão|FS|38
6|Suinocultura|FS|39
6|Forragicultura e Pastagem|FS|40
6|Melhoramento Genético de Plantas|FS|41
6|Tecnologia de Produção de Sementes|FS|42
6|Conservação de Água e Solo|FE|43
6|Fruticultura|FS|44
7|Fisiologia e Manejo Pós-Colheita|FE|45
7|Culturas I|FS|46
7|Culturas II|FS|47
7|Agricultura Orgânica|FS|48
7|Paisagismo e Floricultura|FS|49
7|Bovinocultura de Corte e de Leite|FS|50
8|Secagem e Armazenamento de Grãos|FS|51
8|Tecnologia dos Produtos Agropecuários|FS|52
8|Administração e Economia Rural|FS|53
8|Recuperação de Áreas Degradadas|FS|54
8|Culturas III|FS|55
8|Silvicultura e Sistemas Agroflorestais|FS|56
8|Plantas Medicinais, Aromáticas e Condimentares|FS|57
9|Marketing e Agronegócio|FS|59
9|Assistência Técnica e Extensão Rural|FS|60
9|Legislação Ambiental e Ética Profissional|FE|61
`.trim().split(/\r?\n/).map((linha) => {
  const [periodo, nome, nucleo, codigo] = linha.split("|");
  return {
    periodo: Number(periodo),
    nome,
    nucleo,
    codigo: Number(codigo),
  };
});

// Elementos da página
const pesquisa = document.getElementById("pesquisa-disciplina");
const filtros = document.getElementById("filtros-periodos");
const lista = document.getElementById("lista-disciplinas");
const tituloPeriodo = document.getElementById("titulo-periodo");
const quantidadeDisciplinas = document.getElementById("quantidade-disciplinas");

if (
  !(pesquisa instanceof HTMLInputElement) ||
  !(filtros instanceof HTMLDivElement) ||
  !(lista instanceof HTMLDivElement) ||
  !(tituloPeriodo instanceof HTMLHeadingElement) ||
  !(quantidadeDisciplinas instanceof HTMLParagraphElement)
) {
  throw new Error("Não foi possível encontrar os elementos da lista de disciplinas.");
}

// Filtros e renderização
let periodoSelecionado = null;
const periodos = [...new Set(disciplinas.map((disciplina) => disciplina.periodo))];

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

function criarFiltros() {
  filtros.replaceChildren();

  const opcoes = [null, ...periodos];
  for (const periodo of opcoes) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "filtro-periodo";
    botao.textContent = periodo === null ? "Todos" : `${periodo}º período`;
    botao.setAttribute("aria-pressed", String(periodo === periodoSelecionado));
    botao.addEventListener("click", () => {
      periodoSelecionado = periodo;
      criarFiltros();
      atualizarLista();
    });
    filtros.append(botao);
  }
}

function atualizarLista() {
  const termo = normalizar(pesquisa.value.trim());
  const encontradas = disciplinas.filter((disciplina) => {
    const correspondeAoPeriodo =
      periodoSelecionado === null || disciplina.periodo === periodoSelecionado;
    return correspondeAoPeriodo && normalizar(disciplina.nome).includes(termo);
  });

  tituloPeriodo.textContent =
    periodoSelecionado === null
      ? "Todas as disciplinas"
      : `Disciplinas do ${periodoSelecionado}º período`;

  const substantivo = encontradas.length === 1 ? "disciplina encontrada" : "disciplinas encontradas";
  quantidadeDisciplinas.textContent = `${encontradas.length} ${substantivo}`;
  lista.replaceChildren();

  if (encontradas.length === 0) {
    const mensagem = document.createElement("p");
    mensagem.className = "sem-resultados";
    mensagem.textContent = "Nenhuma disciplina encontrada.";
    lista.append(mensagem);
    return;
  }

  for (const disciplina of encontradas) {
    const card = document.createElement("article");
    card.className = "card";

    const nome = document.createElement("h3");
    nome.textContent = disciplina.nome;

    const detalhes = document.createElement("p");
    detalhes.className = "dados-disciplina";
    detalhes.textContent =
      `${disciplina.periodo}º período · Núcleo ${disciplina.nucleo} · Código ${disciplina.codigo}`;

    card.append(nome, detalhes);
    lista.append(card);
  }
}

pesquisa.addEventListener("input", atualizarLista);
criarFiltros();
atualizarLista();
