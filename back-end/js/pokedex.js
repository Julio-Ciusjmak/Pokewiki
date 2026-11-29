const POR_PAGINA = 25;

const lista = document.getElementById("lista");
const btnMais = document.getElementById("btn-mais");
let pokemons = [];
let mostrados = 0;

async function iniciar() {
  try {
    const resposta = await fetch("../../back-end/js/pokemons.json");
    const dados = await resposta.json();

    // transforma { "1": {...}, "2": {...} } em lista ordenada por id
    pokemons = Object.entries(dados)
      .map(([id, p]) => ({ id: Number(id), nome: p.nome }))
      .sort((a, b) => a.id - b.id);

    mostrarMais();
  } catch (erro) {
    console.error("Erro:", erro);
    lista.textContent = "Não foi possível carregar os Pokémon.";
  }
}

function mostrarMais() {
  const lote = pokemons.slice(mostrados, mostrados + POR_PAGINA);

  let html = "";
  lote.forEach(p => {
    html += `
      <a href="pokemon.html?id=${p.id}" class="card">
        <img loading="lazy" src="../img_pkm/${p.id}.png" alt="${p.nome}">
         <span class="numero">#${String(p.id).padStart(3, "0")}</span>
        <p>${p.nome}</p>
      </a>`;
  });

  lista.insertAdjacentHTML("beforeend", html);
  mostrados += lote.length;

  // esconde o botão quando não há mais Pokémon
  btnMais.style.display = mostrados >= pokemons.length ? "none" : "block";
}

btnMais.addEventListener("click", mostrarMais);

document.getElementById("busca").addEventListener("input", (e) => {
  const termo = e.target.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    const nome = card.querySelector("p").textContent.toLowerCase();
    card.style.display = nome.includes(termo) ? "" : "none";
  });
});

iniciar();