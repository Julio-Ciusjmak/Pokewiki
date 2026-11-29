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

const id = new URLSearchParams(location.search).get("id") || 1;
const img = document.getElementById("img-pokemon");
const btnShiny = document.getElementById("btn-shiny");
const btnMacho = document.getElementById("btn-macho");
const btnFemea = document.getElementById("btn-femea");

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

    const tipos = document.getElementById("tipos");
tipos.innerHTML = pokemon.tipos.map(tipo => `
  <div class="tipo">
    <img src="../img_tipo/${tipo}.png" alt="${NOMES_TIPOS[tipo] || tipo}">
    <span>${NOMES_TIPOS[tipo] || tipo}</span>
  </div>
`).join("");

    const descricao = document.getElementById("descricao");
    if (descricao) descricao.textContent = pokemon.descricao;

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