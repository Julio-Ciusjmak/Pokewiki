const JOGOS = {
  red:  { nome: "Pokémon Red/Blue",  icone: "../img_jogos/redblue.png" },
  yellow:  { nome: "Pokémon Red/Blue",  icone: "../img_jogos/yellow.png" },
  gold: { nome: "Pokémon Gold", icone: "../img_jogos/gold.png" },
  silver: { nome: "Pokémon Silver", icone: "../img_jogos/silver.png" },
  crystal: { nome: "Pokémon Crystal", icone: "../img_jogos/crystal.png" },
  ruby: { nome: "Pokémon Ruby", icone: "../img_jogos/ruby.png" }
};

let descricoes = {};
let jogoAtual = null;

const btnJogo = document.getElementById("btn-jogo");
const iconeJogo = document.getElementById("icone-jogo");
const listaJogos = document.getElementById("lista-jogos");
const descricaoEl = document.getElementById("descricao");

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

btnJogo.addEventListener("click", () => {
  listaJogos.hidden = !listaJogos.hidden;
});

// clicar fora fecha a lista
document.addEventListener("click", (e) => {
  if (!e.target.closest(".seletor-jogo")) listaJogos.hidden = true;
});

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

//id's
const id = new URLSearchParams(location.search).get("id") || 1;
const img = document.getElementById("img-pokemon");
const btnShiny = document.getElementById("btn-shiny");
const btnMacho = document.getElementById("btn-macho");
const btnFemea = document.getElementById("btn-femea");

//definindo botões ao abrir o site
let shiny = false;
let genero = "macho";


function atualizarImagem() {
  let arquivo = String(id);
  if (genero === "femea") arquivo += "_f";
  if (shiny) arquivo += "_shiny";

  img.src = `../img_pkm/${arquivo}.png`;

  btnMacho.classList.toggle("ativo", genero === "macho");
  btnFemea.classList.toggle("ativo", genero === "femea");
  btnShiny.classList.toggle("ativo", shiny);
}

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

// se a imagem da fêmea não existir, volta para a do macho
img.addEventListener("error", () => {
  if (genero === "femea") {
    genero = "macho";
    atualizarImagem();
  }
});

async function carregarPokemon() {
  try {
    const resposta = await fetch("../../back-end/js/pokemons.json");
    const lista = await resposta.json();
    const pokemon = lista[id];

    if (!pokemon) {
      document.getElementById("nome").textContent = "Pokémon não encontrado";
      return;
    }

    const numero = String(id).padStart(3, "0");
    document.getElementById("nome").textContent = `#${numero} ${pokemon.nome}`;

    //colocando tipos de acordo com o id
    const tipos = document.getElementById("tipos");
tipos.innerHTML = pokemon.tipos.map(tipo => `
  <div class="tipo">
    <img src="../img_tipo/${tipo}.png" alt="${NOMES_TIPOS[tipo] || tipo}">
    <span>${NOMES_TIPOS[tipo] || tipo}</span>
  </div>
`).join("");

//colocando descrição de acordo com o id
descricoes = pokemon.descricoes || {};
const chaves = Object.keys(descricoes).filter(c => JOGOS[c]);

if (chaves.length > 0) {
  selecionarJogo(chaves[0]);
} else {
  document.querySelector(".seletor-jogo").style.display = "none";
}


    // só mostra os botões de gênero se houver diferença visual
    if (!pokemon.diferenca_genero) {
      document.querySelector(".generos").style.display = "none";
    }
  } catch (erro) {
    console.error("Erro:", erro);
  }
}

atualizarImagem();
carregarPokemon();