const id = new URLSearchParams(location.search).get("id") || 1;

// ===== COLE AQUI os seus NOMES_TIPOS e JOGOS =====
const JOGOS = {
  red:  { nome: "Pokémon Red/Blue",  icone: "../img_jogos/redblue.png" },
  yellow:  { nome: "Pokémon Yellow",  icone: "../img_jogos/yellow.png" },
  gold: { nome: "Pokémon Gold", icone: "../img_jogos/gold.png" },
  silver: { nome: "Pokémon Silver", icone: "../img_jogos/silver.png" },
  crystal: { nome: "Pokémon Crystal", icone: "../img_jogos/crystal.png" },
  ruby: { nome: "Pokémon Ruby/Sapphire", icone: "../img_jogos/ruby.png" },
  firered: { nome: "Pokémon Firered", icone: "../img_jogos/firered.png" },
  leafgreen: { nome: "Pokémon LeafGreen", icone: "../img_jogos/leafgreen.png" },
  emerald: { nome: "Pokémon Emerald", icone: "../img_jogos/emerald.png" },
  dppt: { nome: "Pokémon Diamond/Pearl/Platinum", icone: "../img_jogos/dppt.png" },
  heartgold: { nome: "Pokémon HeartGold", icone: "../img_jogos/heartgold.png" },
  leafgreen: { nome: "Pokémon LeafGreen", icone: "../img_jogos/soulsilver.png" },
};

//lista de tipos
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

const img = document.getElementById("img-pokemon");
const btnShiny = document.getElementById("btn-shiny");
const btnMacho = document.getElementById("btn-macho");
const btnFemea = document.getElementById("btn-femea");
const nomeEl = document.getElementById("nome");
const tiposEl = document.getElementById("tipos");
const descricaoEl = document.getElementById("descricao");
const btnJogo = document.getElementById("btn-jogo");
const iconeJogo = document.getElementById("icone-jogo");
const listaJogos = document.getElementById("lista-jogos");
const selectForma = document.getElementById("select-forma");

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
  descricaoEl.textContent = descricoes[chave];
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
  }
});

// ---------- carregamento ----------
async function carregarPokemon() {
  try {
    const resposta = await fetch("../../back-end/js/pokemons.json");
    const lista = await resposta.json();
    pokemon = lista[id];

    if (!pokemon) {
      nomeEl.textContent = "Pokémon não encontrado";
      return;
    }

    // Pokémon sem "formas" vira uma forma única
    formas = pokemon.formas || { normal: pokemon };
    const chaves = Object.keys(formas);

    selectForma.innerHTML = chaves
      .map(c => `<option value="${c}">${formas[c].nome || c}</option>`)
      .join("");

    // com uma forma só, a caixa não precisa aparecer
    document.getElementById("seletor-forma").style.display =
      chaves.length > 1 ? "" : "none";

    aplicarForma(chaves[0]);
  } catch (erro) {
    console.error("Erro:", erro);
  }
}

carregarPokemon();