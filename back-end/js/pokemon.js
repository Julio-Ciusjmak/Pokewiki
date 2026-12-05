//Número máximo de Pokémon
const TOTAL_POKEMON = 1025; 
//Definindo o que é um id, começando por 1
const id = parseInt(new URLSearchParams(location.search).get("id")) || 1;
//Adicionando +1 ou -1 a id para navegar entre Pokémon
const idAnterior = id === 1 ? TOTAL_POKEMON : id - 1;
const idProximo  = id === TOTAL_POKEMON ? 1 : id + 1;
//Comando para voltar ou avançar ao clicar nos botões
document.getElementById("btn-anterior").addEventListener("click", () => {
  window.location.href = `pokemon.html?id=${idAnterior}`;
});

document.getElementById("btn-proximo").addEventListener("click", () => {
  window.location.href = `pokemon.html?id=${idProximo}`;
});
//Definindo campos que aparecem em uma tabela juntos, sendo informções dos Pokémon
const CAMPOS = [
  { chave: "categoria",   rotulo: "Categoria" },
  { chave: "altura",      rotulo: "Altura",      formato: v => `${v} m` },
  { chave: "peso",        rotulo: "Peso",        formato: v => `${v} kg` },
  { chave: "habilidades", rotulo: "Habilidades", formato: v => v.join(", ") }
];
//Comando para mudar a forma mostrada do Pokémon
function mostrarInfo(forma) {
  document.getElementById("dados").innerHTML = CAMPOS
    .filter(c => forma[c.chave] !== undefined)
    .map(c => {
      const valor = c.formato ? c.formato(forma[c.chave]) : forma[c.chave];
      return `<div class="dado"><span class="rotulo">${c.rotulo}</span><span>${valor}</span></div>`;
    })
    .join("");

  const sobre = document.getElementById("sobre");
  sobre.innerHTML = formatar(forma.sobre || "");
  sobre.style.display = forma.sobre ? "" : "none";
}
//Tabela de categorias de movimentos de Pokémon
const TABELAS_MOVIMENTOS = [
  { chave: "nivel",    titulo: "Por nível",         coluna: "Nv.", campo: "nivel" },
  { chave: "tm",       titulo: "Por TM",            coluna: "TM",  campo: "tm" },
  { chave: "ovo",      titulo: "Por ovo (Egg Move)" },
  { chave: "evolucao", titulo: "Ao evoluir" }
];
//Cria tabela de movimentos dos Pokémon
function linhaMovimento(m, tabela) {
  const golpe = { ...(catalogoMovimentos[m.movimento] || {}), ...m };
  const tipoGolpe = golpe.tipo;

  return `
    <tr>
      ${tabela.campo ? `<td>${m[tabela.campo] ?? "-"}</td>` : ""}
      <td>${golpe.nome || m.movimento}</td>
      <td>${tipoGolpe
        ? `<img src="../img_tipo/${tipoGolpe}.png" alt=""> ${NOMES_TIPOS[tipoGolpe] || tipoGolpe}`
        : "-"}</td>
      <td>${golpe.categoria || "-"}</td>
      <td>${golpe.poder ?? "-"}</td>
      <td>${golpe.precisao ?? "-"}</td>
      <td>${golpe.pp ?? "-"}</td>
    </tr>`;
}

function mostrarMovimentos(forma) {
  const el = document.getElementById("movimentos");
  let grupos = forma.movimentos || {};

  // formato antigo (lista simples) conta como "por nível"
  if (Array.isArray(grupos)) grupos = { nivel: grupos };

  // só as tabelas que têm golpes
  const visiveis = TABELAS_MOVIMENTOS.filter(t => (grupos[t.chave] || []).length > 0);

  if (visiveis.length === 0) {
    el.style.display = "none";
    el.innerHTML = "";
    return;
  }

  // botões das abas
  const abas = visiveis
    .map((t, i) => `
      <button class="aba ${i === 0 ? "ativo" : ""}" data-aba="${t.chave}">
        ${t.titulo}
      </button>`)
    .join("");

  // uma tabela por aba; só a primeira fica visível
  const tabelas = visiveis
    .map((t, i) => `
      <table data-tabela="${t.chave}" ${i === 0 ? "" : "hidden"}>
        <thead>
          <tr>
            ${t.campo ? `<th>${t.coluna}</th>` : ""}
            <th>Movimento</th><th>Tipo</th><th>Categoria</th>
            <th>Poder</th><th>Precisão</th><th>PP</th>
          </tr>
        </thead>
        <tbody>
          ${grupos[t.chave].map(m => linhaMovimento(m, t)).join("")}
        </tbody>
      </table>`)
    .join("");

  el.style.display = "";
  el.innerHTML = `<h2>Movimentos</h2><div class="abas">${abas}</div>${tabelas}`;
}

document.getElementById("movimentos").addEventListener("click", (e) => {
  const botao = e.target.closest("[data-aba]");
  if (!botao) return;

  const el = document.getElementById("movimentos");
  el.querySelectorAll("[data-aba]").forEach(b =>
    b.classList.toggle("ativo", b === botao)
  );
  el.querySelectorAll("[data-tabela]").forEach(t => {
    t.hidden = t.dataset.tabela !== botao.dataset.aba;
  });
});
//Função para adicionar itálico, áspas e bold no texto
function formatar(texto) {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br>");
}

let catalogoMovimentos = {};

async function carregarMovimentos() {
  try {
    const resposta = await fetch("../../back-end/movimentos.json");
    catalogoMovimentos = await resposta.json();
  } catch (erro) {
    console.error("Erro ao carregar movimentos:", erro);
  }
}

//Lista de jogos Pokémon
const JOGOS = {
  red:  { nome: "Pokémon Red/Blue",  icone: "../img_jogos/redblue.png" },
  yellow:  { nome: "Pokémon Yellow",  icone: "../img_jogos/yellow.png" },
  gold: { nome: "Pokémon Gold", icone: "../img_jogos/gold.png" },
  silver: { nome: "Pokémon Silver", icone: "../img_jogos/silver.png" },
  crystal: { nome: "Pokémon Crystal", icone: "../img_jogos/crystal.png" },
  ruby: { nome: "Pokémon Ruby", icone: "../img_jogos/ruby.png" },
  sapphire: { nome: "Pokémon Sapphire", icone: "../img_jogos/sapphire.png" },
  firered: { nome: "Pokémon Firered", icone: "../img_jogos/firered.png" },
  leafgreen: { nome: "Pokémon LeafGreen", icone: "../img_jogos/leafgreen.png" },
  emerald: { nome: "Pokémon Emerald", icone: "../img_jogos/emerald.png" },
  diamond: { nome: "Pokémon Diamond", icone: "../img_jogos/diamond.png" },
  pearl: { nome: "Pokémon Pearl", icone: "../img_jogos/pearl.png" },
  platinum: { nome: "Pokémon Platinum", icone: "../img_jogos/platinum.png" },
  heartgold: { nome: "Pokémon HeartGold", icone: "../img_jogos/heartgold.png" },
  soulsilver: { nome: "Pokémon SoulSilver", icone: "../img_jogos/soulsilver.png" },
  black: { nome: "Pokémon Black", icone: "../img_jogos/black.png" },
  white: { nome: "Pokémon White", icone: "../img_jogos/white.png" },
  black2: { nome: "Pokémon Black 2", icone: "../img_jogos/black2.png" },
  white2: { nome: "Pokémon White 2", icone: "../img_jogos/white2.png" },
  x: { nome: "Pokémon X", icone: "../img_jogos/x.png" },
  y: { nome: "Pokémon Y", icone: "../img_jogos/y.png" },
  or: { nome: "Pokémon Omega Ruby", icone: "../img_jogos/or.png" },
  as: { nome: "Pokémon Alpha Sapphire", icone: "../img_jogos/as.png" },
  sun: { nome: "Pokémon Sun", icone: "../img_jogos/sun.png" },
  moon: { nome: "Pokémon Moon", icone: "../img_jogos/moon.png" },
  ultrasun: { nome: "Pokémon Ultra Sun", icone: "../img_jogos/ultrasun.png" },
  ultramoon: { nome: "Pokémon Ultra Moon", icone: "../img_jogos/ultramoon.png" },
  sword: { nome: "Pokémon Sword", icone: "../img_jogos/sword.png" },
  shield: { nome: "Pokémon Shield", icone: "../img_jogos/shield.png" },
  bd: { nome: "Pokémon Brilliant Diamond", icone: "../img_jogos/bd.png" },
  sp: { nome: "Pokémon Shining Pearl", icone: "../img_jogos/sp.png" },
  legendsarceus: { nome: "Pokémon Legends: Arceus", icone: "../img_jogos/legendsarceus.png" },
  letsgo: { nome: "Pokémon Let's Go: Pikachu/Let's Go: Eevee", icone: "../img_jogos/letsgo.png" },
  scarlet: { nome: "Pokémon Scarlet", icone: "../img_jogos/scarlet.png" },
  violet: { nome: "Pokémon Violet", icone: "../img_jogos/violet.png" },
  legendsza: { nome: "Pokémon Legends: Z-A", icone: "../img_jogos/legendsza.png" }
};

//Lista de tipos
const NOMES_TIPOS = {
  normal: "Normal",
  fogo: "Fogo",
  agua: "Água",
  eletrico: "Elétrico",
  planta: "Planta",
  gelo: "Gelo",
  lutador: "Lutador",
  venenoso: "Venenoso",
  terrestre: "Terrestre",
  voador: "Voador",
  psiquico: "Psíquico",
  inseto: "Inseto",
  pedra: "Pedra",
  fantasma: "Fantasma",
  dragao: "Dragão",
  sombrio: "Sombrio",
  aco: "Aço",
  fada: "Fada"
};
//Elementos da página Pokémon
const img = document.getElementById("img-pokemon");
const btnShiny = document.getElementById("btn-shiny");
const btnMacho = document.getElementById("btn-macho");
const btnFemea = document.getElementById("btn-femea");
const nomeEl = document.getElementById("titulo");
const tiposEl = document.getElementById("tipos");
const descricaoEl = document.getElementById("descricao");
const btnJogo = document.getElementById("btn-jogo");
const iconeJogo = document.getElementById("icone-jogo");
const listaJogos = document.getElementById("lista-jogos");
const selectForma = document.getElementById("select-forma");
//Volta tudo para nulo para reescrever
let pokemon = null;
let formas = {};
let formaAtual = null;
let shiny = false;
let genero = "macho";
let descricoes = {};
let jogoAtual = null;

// ---------- imagem ----------
function atualizarImagem() {
  const forma = formas[formaAtual];
  let arquivo = forma.arquivo || String(id);
  if (genero === "femea") arquivo += "_f";
  if (shiny) arquivo += "_shiny";

  img.src = `../img_pkm/${arquivo}.png`;
  //Botões de macho, fêmea e shiny
  btnMacho.classList.toggle("ativo", genero === "macho");
  btnFemea.classList.toggle("ativo", genero === "femea");
  btnShiny.classList.toggle("ativo", shiny);
}

// ---------- tipos ----------
function mostrarTipos(forma) {
  tiposEl.innerHTML = (forma.tipos || []).map(tipo => `
    <div class="tipo">
      <img src="../img_tipo/${tipo}.png" alt="${NOMES_TIPOS[tipo] || tipo}">
      <span>${NOMES_TIPOS[tipo] || tipo}</span>
    </div>
  `).join("");
}

// ---------- jogos / descrição ----------
function selecionarJogo(chave) {
  jogoAtual = chave;
  iconeJogo.src = JOGOS[chave].icone;
  iconeJogo.alt = JOGOS[chave].nome;
  descricaoEl.innerHTML = formatar(descricoes[chave]);
  montarLista();
  listaJogos.hidden = true;
}

function montarLista() {
  listaJogos.innerHTML = "";

  Object.keys(descricoes)
    .filter(chave => chave !== jogoAtual && JOGOS[chave])
    .forEach(chave => {
      const botao = document.createElement("button");
      botao.className = "opcao-jogo";
      botao.title = JOGOS[chave].nome;
      botao.innerHTML = `<img src="${JOGOS[chave].icone}" alt="${JOGOS[chave].nome}">`;
      botao.addEventListener("click", () => selecionarJogo(chave));
      listaJogos.appendChild(botao);
    });
}

// ---------- troca de forma ----------
function aplicarForma(chave) {
  formaAtual = chave;
  const forma = formas[chave];

  nomeEl.textContent = `#${String(id).padStart(3, "0")} ${forma.nome || pokemon.nome}`;
  mostrarTipos(forma);
  mostrarInfo(forma);
mostrarMovimentos(forma);

  // botões de gênero só aparecem se esta forma tiver diferença
  const temGenero = !!forma.diferenca_genero;
  document.querySelector(".generos").style.display = temGenero ? "" : "none";
  if (!temGenero) genero = "macho";

  // descrições: mantém o jogo atual se a forma tiver texto dele
  descricoes = forma.descricoes || {};
  const chaves = Object.keys(descricoes).filter(c => JOGOS[c]);
  const seletorJogo = document.querySelector(".seletor-jogo");

  if (chaves.length > 0) {
    seletorJogo.style.display = "";
    selecionarJogo(chaves.includes(jogoAtual) ? jogoAtual : chaves[0]);
  } else {
    seletorJogo.style.display = "none";
    descricaoEl.textContent = "";
  }

  atualizarImagem();
}

// ---------- eventos ----------
btnShiny.addEventListener("click", () => {
  shiny = !shiny;
  atualizarImagem();
});

btnMacho.addEventListener("click", () => {
  genero = "macho";
  atualizarImagem();
});

btnFemea.addEventListener("click", () => {
  genero = "femea";
  atualizarImagem();
});

selectForma.addEventListener("change", () => aplicarForma(selectForma.value));

btnJogo.addEventListener("click", () => {
  listaJogos.hidden = !listaJogos.hidden;
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".seletor-jogo")) listaJogos.hidden = true;
});

// se a imagem da fêmea não existir, volta para o macho
img.addEventListener("error", () => {
  if (genero === "femea") {
    genero = "macho";
    atualizarImagem();
  }else if (shiny) {
    shiny = false;
    atualizarImagem();
  }
});

function montarFormas(p) {
  const { formas, variantes, ...base } = p;
  const resultado = {};

  if (formas) {
    Object.entries(formas).forEach(([chave, forma]) => {
      resultado[chave] = { ...base, ...forma };
    });
  }

  if (variantes) {
    Object.entries(variantes.lista).forEach(([chave, rotulo]) => {
      resultado[chave] = {
        ...base,
        nome: variantes.nome.replace("{v}", rotulo),
        arquivo: variantes.arquivo.replace("{v}", chave)
      };
    });
  }

  if (!formas && !variantes) resultado.normal = base;

  return resultado;
}
// ---------- carregamento ----------
async function carregarPokemon() {
  try {
   const resposta = await fetch(`../../back-end/dados/${id}.json`);

if (!resposta.ok) {
  nomeEl.textContent = "Pokémon não encontrado";
  return;
}



pokemon = await resposta.json();
    // Pokémon sem "formas" vira uma forma única
    formas = montarFormas(pokemon);
    const chaves = Object.keys(formas);

    selectForma.innerHTML = chaves
      .map(c => `<option value="${c}">${formas[c].nome || c}</option>`)
      .join("");

    // com uma forma só, a caixa não precisa aparecer
    document.getElementById("seletor-forma").style.display =
      chaves.length > 1 ? "" : "none";

await carregarMovimentos();
aplicarForma(chaves[0]);

  } catch (erro) {
    console.error("Erro:", erro);
  }
}

carregarPokemon();