const POR_PAGINA = 25;
const TOTAL = 1025;

const lista = document.getElementById("lista");
const btnMais = document.getElementById("btn-mais");
let offset = 0;
let carregando = false;

async function carregar() {
  if (carregando) return;
  carregando = true;
  btnMais.disabled = true;
  btnMais.textContent = "Carregando...";

  try {
    // não passa de 1025 no último lote
    const limite = Math.min(POR_PAGINA, TOTAL - offset);
    const resposta = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limite}&offset=${offset}`
    );
    const dados = await resposta.json();

    let html = "";
    dados.results.forEach((p, i) => {
      const id = offset + i + 1;
      const nome = p.name[0].toUpperCase() + p.name.slice(1);

      html += `
        <a href="pokemon.html?id=${id}" class="card">
          <img loading="lazy"
               src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png"
               alt="${nome}">
          <p>${nome}</p>
        </a>`;
    });

    lista.insertAdjacentHTML("beforeend", html);
    offset += limite;

    if (offset >= TOTAL) {
      btnMais.style.display = "none"; // acabou a lista
    } else {
      btnMais.textContent = "Carregar mais";
    }
  } catch (erro) {
    console.error("Erro:", erro);
    btnMais.textContent = "Erro, tentar de novo";
  } finally {
    carregando = false;
    btnMais.disabled = false;
  }
}

btnMais.addEventListener("click", carregar);
carregar(); // primeiro lote ao abrir a página