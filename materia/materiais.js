// Dados: período|disciplina|conteúdo programático
const disciplinas = `
1|Matemática para Ciências Agrárias|Razão, proporção e regra de três.; Porcentagem e grandezas proporcionais.; Geometria plana e espacial.; Funções de primeiro e segundo grau.; Limites, derivadas e integrais.; Matrizes, sistemas lineares e geometria analítica.
1|Biologia Celular|Métodos de estudo das células.; Estrutura e funcionamento celular.; Membrana plasmática e citoplasma.; Organelas e núcleo.; Divisão e reprodução celular.
1|Metodologia Científica|Métodos de pesquisa científica.; Pesquisa bibliográfica.; Elaboração de projetos científicos.; Hipóteses, justificativa e objetivos.; Coleta e análise de dados.; Resultados, discussão e conclusão.
1|Sociologia Aplicada|Conceitos básicos das ciências sociais.; Sociologia rural.; Formação histórica do meio rural.; Movimentos e atores sociais.; Transformações sociais no campo.; Desenvolvimento territorial sustentável.
1|Zoologia Geral|Classificação e sistemática dos animais.; Taxonomia e nomenclatura zoológica.; Relações entre os seres vivos.; Morfologia e biologia dos principais grupos animais.; Importância e controle de animais de interesse agrícola.
1|Desenho Técnico|Geometria descritiva.; Escalas, medidas e cotagem.; Perspectivas e vistas ortogonais.; Desenhos arquitetônicos rurais.; Representação de projetos de irrigação e topografia.; Desenho assistido por computador (CAD).
1|Química Geral|Matéria e energia.; Modelos atômicos e tabela periódica.; Ligações químicas.; Funções inorgânicas e reações químicas.; Estequiometria e soluções.; Equilíbrio químico e eletroquímica.
2|Física para Ciências Agrárias|Grandezas físicas e unidades de medida.; Cinemática e dinâmica.; Leis de Newton.; Trabalho, energia e potência.; Hidrostática e termodinâmica.; Aplicações da Física nas Ciências Agrárias.
2|Topografia|Conceitos e instrumentos topográficos.; Medidas de distâncias e ângulos.; Levantamentos planimétricos e altimétricos.; Representação do terreno.; Cálculos de áreas e volumes.; Noções de curvas de nível.
2|Estatística Básica|Organização e apresentação de dados.; Tabelas e gráficos.; Medidas de tendência central.; Medidas de dispersão.; Probabilidade.; Distribuições de frequência.
2|Gênese e Classificação do Solo|Formação e origem dos solos.; Fatores e processos de formação.; Propriedades físicas, químicas e morfológicas.; Horizontes e perfil do solo.; Classificação dos solos.; Sistema Brasileiro de Classificação de Solos.
2|Morfologia Vegetal e Botânica Sistemática|Organização e estrutura das plantas.; Raiz, caule, folhas, flores, frutos e sementes.; Morfologia dos órgãos vegetais.; Identificação e classificação de plantas.; Sistemática e nomenclatura botânica.
2|Anatomia Vegetal|Organização dos tecidos vegetais.; Tecidos meristemáticos e permanentes.; Estrutura anatômica de raízes, caules e folhas.; Tecidos de condução e sustentação.; Anatomia de órgãos reprodutivos.
2|Química Orgânica|Estrutura e propriedades dos compostos orgânicos.; Cadeias carbônicas.; Funções orgânicas.; Nomenclatura dos compostos.; Isomeria.; Reações e aplicações dos compostos orgânicos.
3|Meteorologia Agrícola e Bioclimatologia|Atmosfera e elementos meteorológicos.; Temperatura, umidade e pressão atmosférica.; Radiação solar e ventos.; Precipitação e evapotranspiração.; Balanço hídrico.; Influência do clima no desenvolvimento das plantas e animais.
3|Geoprocessamento e Georreferenciamento|Conceitos de geoprocessamento.; Sistemas de coordenadas e projeções cartográficas.; Georreferenciamento de áreas.; Sistemas de Informação Geográfica (SIG).; Manipulação e interpretação de dados espaciais.; Aplicações na agricultura.
3|Fisiologia Vegetal|Relações hídricas das plantas.; Absorção e transporte de água e nutrientes.; Fotossíntese e respiração.; Metabolismo vegetal.; Hormônios e reguladores de crescimento.; Crescimento, desenvolvimento e reprodução vegetal.
3|Entomologia Agrícola|Morfologia e anatomia dos insetos.; Classificação e identificação.; Biologia e comportamento.; Ecologia e relações com as plantas.; Insetos-praga e insetos benéficos.; Métodos de controle de pragas.
3|Bioquímica|Estrutura e função das biomoléculas.; Carboidratos, lipídios e proteínas.; Enzimas e vitaminas.; Metabolismo energético.; Respiração celular.; Metabolismo de substâncias nos organismos vivos.
3|Microbiologia Geral|Características dos microrganismos.; Bactérias, fungos, vírus e outros grupos.; Crescimento e reprodução microbiana.; Metabolismo dos microrganismos.; Técnicas de cultivo e identificação.; Importância dos microrganismos.
3|Química Analítica|Fundamentos da análise química.; Preparo de soluções.; Concentração e diluição.; Análise volumétrica e gravimétrica.; Equilíbrio químico.; Métodos de análise de amostras.
4|Sensoriamento Remoto Aplicado|Princípios do sensoriamento remoto.; Sensores e imagens de satélite.; Interpretação de imagens.; Resolução espacial, espectral e temporal.; Aplicações no monitoramento agrícola.
4|Estatística Experimental|Planejamento de experimentos.; Delineamentos experimentais.; Análise de variância.; Testes de comparação de médias.; Regressão e correlação.; Interpretação de resultados experimentais.
4|Fertilidade do Solo|Propriedades químicas do solo.; Nutrientes essenciais às plantas.; Acidez e calagem.; Disponibilidade de nutrientes.; Análise e interpretação da fertilidade.; Manejo da fertilidade do solo.
4|Alimentação e Nutrição Animal|Nutrientes e suas funções.; Digestão e metabolismo animal.; Exigências nutricionais.; Alimentos e ingredientes utilizados na alimentação.; Formulação e balanceamento de rações.; Manejo alimentar dos animais.
4|Fitopatologia I|Conceitos básicos de fitopatologia.; Agentes causadores de doenças.; Relação entre patógeno, hospedeiro e ambiente.; Sintomas e sinais de doenças.; Ciclo das relações patógeno-hospedeiro.; Diagnose e princípios de controle de doenças.
4|Construções Rurais|Materiais de construção.; Planejamento de instalações rurais.; Projetos e representação de construções.; Instalações para animais.; Ambientes de armazenamento e produção.; Noções de orçamento e dimensionamento.
4|Nutrição Mineral de Plantas|Elementos essenciais às plantas.; Absorção e transporte de nutrientes.; Funções dos nutrientes.; Deficiências e toxicidades nutricionais.; Diagnose do estado nutricional.; Interação entre nutrientes e metabolismo vegetal.
4|Microbiologia do Solo|Comunidades microbianas do solo.; Bactérias, fungos e outros microrganismos.; Ciclos biogeoquímicos.; Fixação biológica de nitrogênio.; Decomposição da matéria orgânica.; Relações entre microrganismos, solo e plantas.
5|Mecanização Agrícola|Funcionamento de motores e tratores agrícolas.; Sistemas de alimentação, transmissão e resfriamento.; Lubrificação e manutenção de máquinas.; Operação segura de tratores.; Implementos agrícolas.; Regulagem de semeadoras e pulverizadores.; Colheita mecanizada e capacidade operacional.
5|Plantas Daninhas|Identificação e classificação de plantas daninhas.; Biologia, germinação e dormência.; Competição entre plantas daninhas e culturas.; Métodos de controle.; Herbicidas, formulações e modos de ação.; Seletividade e resistência a herbicidas.; Tecnologia de aplicação.
5|Adubos e Adubações|Amostragem e análise química do solo.; Interpretação dos resultados da análise.; Corretivos da acidez do solo.; Tipos e características dos fertilizantes.; Formulação e recomendação de adubação.; Formas e épocas de aplicação.; Adubação das principais culturas agrícolas.
5|Genética na Agropecuária|Estrutura e organização do material genético.; DNA, replicação, transcrição e tradução.; Leis de Mendel e padrões de herança.; Mitose e meiose.; Mutações e alterações cromossômicas.; Ligação gênica e mapeamento genético.; Genética molecular e biotecnologia.
5|Fitopatologia II|Ciclo das relações entre patógeno, hospedeiro e ambiente.; Epidemiologia das doenças de plantas.; Desenvolvimento e disseminação de epidemias.; Variabilidade dos fitopatógenos.; Mecanismos de defesa das plantas.; Fungicidas e outros métodos de controle.; Resistência de plantas a patógenos.
5|Avicultura|Importância econômica da produção avícola.; Raças e cruzamentos de aves.; Instalações e equipamentos.; Produção de frangos de corte e galinhas poedeiras.; Manejo alimentar e reprodutivo.; Incubação artificial e criação de pintinhos.; Biosseguridade e sanidade.
5|Olericultura|Classificação e identificação de hortaliças.; Produção de mudas e propagação.; Preparo do solo e adubação.; Implantação e condução de hortas.; Irrigação e manejo das culturas.; Colheita, classificação e embalagem.; Pós-colheita e comercialização.
6|Hidráulica e Irrigação|Propriedades físicas dos fluidos.; Hidrostática e hidrodinâmica.; Escoamento e condução de água.; Sistemas e métodos de irrigação.; Necessidade hídrica das culturas.; Dimensionamento de sistemas de irrigação.; Manejo e eficiência da irrigação.
6|Agricultura de Precisão|Conceitos e fundamentos da agricultura de precisão.; Sistemas de posicionamento por satélite (GPS/GNSS).; Sensoriamento e monitoramento agrícola.; Mapeamento da variabilidade espacial.; Amostragem georreferenciada.; Aplicação localizada de insumos.; Máquinas e tecnologias utilizadas na agricultura de precisão.
6|Suinocultura|Importância econômica da criação de suínos.; Raças e características produtivas.; Sistemas de produção.; Instalações e equipamentos.; Manejo reprodutivo e alimentar.; Manejo sanitário.; Produção de leitões e suínos para abate.
6|Forragicultura e Pastagem|Características das plantas forrageiras.; Formação e estabelecimento de pastagens.; Manejo de pastagens.; Adubação e recuperação de áreas.; Sistemas de pastejo.; Conservação de forragens.; Produção de feno e silagem.
6|Melhoramento Genético de Plantas|Variabilidade genética vegetal.; Hereditariedade e características quantitativas.; Métodos de melhoramento.; Seleção e cruzamentos.; Obtenção de novas cultivares.; Melhoramento de espécies agrícolas.; Biotecnologia aplicada ao melhoramento vegetal.
6|Tecnologia de Produção de Sementes|Formação e desenvolvimento das sementes.; Fisiologia e germinação.; Dormência e vigor.; Produção e beneficiamento de sementes.; Colheita e armazenamento.; Análise de qualidade e pureza.; Certificação e legislação de sementes.
6|Conservação de Água e Solo|Erosão e degradação do solo.; Conservação das propriedades físicas e químicas.; Práticas conservacionistas.; Plantio direto e cultivo mínimo.; Terraceamento e controle do escoamento superficial.; Manejo da água no solo.; Recuperação e conservação de áreas agrícolas.
6|Fruticultura|Importância econômica da produção de frutas.; Classificação e características das espécies frutíferas.; Propagação e produção de mudas.; Implantação de pomares.; Poda e manejo das plantas.; Irrigação e adubação.; Colheita e pós-colheita de frutas.
7|Fisiologia e Manejo Pós-Colheita|Fisiologia de produtos vegetais após a colheita.; Respiração e transpiração.; Maturação e amadurecimento.; Fatores que afetam a conservação.; Técnicas de armazenamento.; Controle de perdas pós-colheita.; Transporte e comercialização.
7|Culturas I|Importância econômica das culturas agrícolas.; Características botânicas e fisiológicas.; Exigências climáticas e de solo.; Cultivares e variedades.; Implantação e manejo das lavouras.; Adubação e tratos culturais.; Colheita e produtividade.
7|Culturas II|Sistemas de produção agrícola.; Características das culturas estudadas.; Escolha de cultivares.; Preparo e manejo do solo.; Semeadura e plantio.; Adubação e controle de plantas daninhas.; Manejo fitossanitário e colheita.
7|Agricultura Orgânica|Princípios da agricultura orgânica.; Agroecologia e sustentabilidade.; Manejo ecológico do solo.; Adubação orgânica e compostagem.; Controle alternativo de pragas e doenças.; Sistemas de produção orgânica.; Certificação e comercialização.
7|Paisagismo e Floricultura|Princípios do paisagismo.; Elementos e composição da paisagem.; Identificação de plantas ornamentais.; Produção de flores e plantas ornamentais.; Propagação e cultivo.; Implantação e manutenção de jardins.; Arborização e projetos paisagísticos.
7|Bovinocultura de Corte e de Leite|Importância econômica da bovinocultura.; Raças e características produtivas.; Sistemas de criação.; Manejo alimentar e nutricional.; Manejo reprodutivo.; Melhoramento genético.; Instalações e manejo sanitário.; Produção de leite e carne.
8|Secagem e Armazenamento de Grãos|Propriedades físicas e qualidade dos grãos.; Umidade e psicrometria.; Métodos e sistemas de secagem.; Aeração e conservação.; Unidades armazenadoras.; Beneficiamento e transporte.; Controle de pragas em grãos armazenados.
8|Tecnologia dos Produtos Agropecuários|Tecnologia de alimentos de origem vegetal e animal.; Higienização e sanitização.; Microbiologia dos alimentos.; Métodos de conservação.; Processamento de leite, carnes, frutas e hortaliças.; Embalagem e armazenamento.; Controle de qualidade e certificação.
8|Administração e Economia Rural|Fundamentos da administração rural.; Economia aplicada à agricultura.; Custos de produção e análise econômica.; Planejamento e gestão de propriedades rurais.; Oferta, demanda e mercado agrícola.; Cooperativismo e associativismo.; Empreendedorismo rural.
8|Recuperação de Áreas Degradadas|Conceitos de degradação ambiental.; Causas e consequências da degradação.; Impactos ambientais no Cerrado.; Recuperação e restauração de ecossistemas.; Técnicas de reabilitação de áreas.; Controle da erosão e recuperação do solo.; Elaboração de projetos de recuperação.
8|Culturas III|Sistemas de produção das culturas estudadas.; Exigências climáticas e edáficas.; Escolha de cultivares.; Implantação e condução das lavouras.; Adubação e manejo fitossanitário.; Colheita e produtividade.
8|Silvicultura e Sistemas Agroflorestais|Importância e fundamentos da silvicultura.; Produção de mudas florestais.; Implantação e manejo de povoamentos.; Espécies florestais nativas e exóticas.; Sistemas agroflorestais.; Integração entre árvores e culturas agrícolas.; Manejo e conservação de recursos naturais.
8|Plantas Medicinais, Aromáticas e Condimentares|Identificação e classificação botânica.; Principais espécies medicinais e aromáticas.; Princípios ativos e propriedades das plantas.; Cultivo e propagação.; Colheita e processamento.; Uso medicinal, aromático e condimentar.; Comercialização e aplicações industriais.
9|Marketing e Agronegócio|Conceitos de marketing e agronegócio.; Cadeias produtivas e canais de distribuição.; Comercialização de produtos agrícolas.; Mercado consumidor e pesquisa de mercado.; Custos, margens e formação de preços.; Desenvolvimento de produtos e serviços.; Planejamento de marketing.
9|Assistência Técnica e Extensão Rural|História da extensão rural no Brasil.; Políticas de assistência técnica e extensão rural.; Agricultura familiar.; Desenvolvimento rural sustentável.; Comunicação rural.; Métodos de extensão e transferência de tecnologia.; Cooperativismo e associativismo.; Planejamento de projetos de intervenção rural.
9|Legislação Ambiental e Ética Profissional|Conceitos de meio ambiente e sustentabilidade.; Legislação ambiental brasileira.; Política Nacional do Meio Ambiente.; Resoluções do CONAMA.; Licenciamento e avaliação de impactos ambientais.; Zoneamento ambiental.; Responsabilidade técnica e ética profissional.; Legislação aplicada às atividades agropecuárias.
10|Trabalho de Conclusão de Curso (TCC)|Definição e delimitação do tema.; Revisão bibliográfica.; Elaboração do projeto de pesquisa.; Definição da metodologia.; Coleta e análise de dados.; Redação do trabalho científico.; Apresentação e defesa do trabalho.
`
  .trim()
  .split(/\r?\n/)
  .map((linha) => {
    const [periodo, nome, conteudos] = linha.split("|");
    return {
      periodo: Number(periodo),
      nome: nome.trim(),
      conteudos: conteudos.split(";").map((conteudo) => conteudo.trim()),
    };
  });
// Elementos da página
const pesquisa = document.getElementById("pesquisa-material");
const filtros = document.getElementById("filtros-materiais");
const lista = document.getElementById("lista-materiais");
const tituloPeriodo = document.getElementById("titulo-materiais");
const quantidadeDisciplinas = document.getElementById("quantidade-materiais");

if (
  !(pesquisa instanceof HTMLInputElement) ||
  !(filtros instanceof HTMLDivElement) ||
  !(lista instanceof HTMLDivElement) ||
  !(tituloPeriodo instanceof HTMLHeadingElement) ||
  !(quantidadeDisciplinas instanceof HTMLParagraphElement)
) {
  throw new Error(
    "Não foi possível encontrar os elementos da lista de materiais.",
  );
}

// Filtros e renderização
let periodoSelecionado = null;
const periodos = [
  ...new Set(disciplinas.map((disciplina) => disciplina.periodo)),
];

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

function criarFiltros() {
  filtros.replaceChildren();

  for (const periodo of [null, ...periodos]) {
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
    const textoPesquisavel = normalizar(
      `${disciplina.nome} ${disciplina.conteudos.join(" ")}`,
    );
    return correspondeAoPeriodo && textoPesquisavel.includes(termo);
  });

  tituloPeriodo.textContent =
    periodoSelecionado === null
      ? "Todas as disciplinas"
      : `Disciplinas do ${periodoSelecionado}º período`;

  const textoQuantidade =
    encontradas.length === 1
      ? "disciplina encontrada"
      : "disciplinas encontradas";
  quantidadeDisciplinas.textContent = `${encontradas.length} ${textoQuantidade}`;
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

    const periodo = document.createElement("p");
    periodo.className = "dados-material";
    periodo.textContent = `${disciplina.periodo}º período`;

    const detalhes = document.createElement("details");
    detalhes.className = "conteudos-material";

    const resumo = document.createElement("summary");
    resumo.textContent = "Conteúdo programático";

    const listaConteudos = document.createElement("ul");
    for (const conteudo of disciplina.conteudos) {
      const item = document.createElement("li");
      item.textContent = conteudo;
      listaConteudos.append(item);
    }

    detalhes.append(resumo, listaConteudos);
    card.append(nome, periodo, detalhes);
    lista.append(card);
  }
}

pesquisa.addEventListener("input", atualizarLista);
criarFiltros();
atualizarLista();
