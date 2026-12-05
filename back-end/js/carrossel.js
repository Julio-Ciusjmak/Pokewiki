const abas = document.querySelectorAll(".aba");
const secoes = document.querySelectorAll(".secao-tema");

abas.forEach(aba => {
  aba.addEventListener("click", (e) => {
    e.preventDefault();
    abas.forEach(a => a.classList.toggle("ativa", a === aba));
    secoes.forEach(s => s.hidden = s.id !== aba.dataset.tema);
  });
});