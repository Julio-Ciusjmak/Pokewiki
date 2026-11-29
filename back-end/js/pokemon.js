const id = new URLSearchParams(location.search).get("id") || 1;
const img = document.getElementById("img-pokemon");
const btn = document.getElementById("btn-shiny");
let shiny = false;

const normal = `../img_pkm/${id}.png`;
const shinyImg = `../img_pkm/${id}_shiny.png`;
img.src = normal;

btn.addEventListener("click", () => {
  shiny = !shiny;
  img.src = shiny ? shinyImg : normal;
});

async function carregarPokemon() {
  try {
    const resposta = await fetch("../../back-end/js/pokemons.json");
    console.log("status:", resposta.status);

    const lista = await resposta.json();
    console.log("lista:", lista, "id:", id);

    const pokemon = lista[id];
    const elNome = document.getElementById("nome");
    console.log("elemento nome:", elNome);

    elNome.textContent = pokemon ? `#${String(id).padStart(3, "0")} ${pokemon.nome}` : "Pokémon não encontrado";
  } catch (erro) {
    console.error("Erro:", erro);
    document.getElementById("nome").textContent = "Erro: " + erro.message;
  }
}

carregarPokemon();