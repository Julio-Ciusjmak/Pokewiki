const fs = require("fs");
const pasta = "back-end/dados";

const indice = fs.readdirSync(pasta)
  .filter(f => f.endsWith(".json"))
  .map(f => {
    const dados = JSON.parse(fs.readFileSync(`${pasta}/${f}`, "utf8"));
    return { id: Number(f.replace(".json", "")), nome: dados.nome };
  })
  .sort((a, b) => a.id - b.id);

fs.writeFileSync("back-end/indice.json", JSON.stringify(indice, null, 2));