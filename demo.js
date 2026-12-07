// Demo de terminal: roda a programação dinâmica numa carga de exemplo.
// Uso:  node demo.js
const { mochila } = require("./mochila.js");

const capacidade = 10;
const itens = [
  { name: "Baú de dobrões",      w: 5, v: 40 },
  { name: "Barril de rum",       w: 4, v: 30 },
  { name: "Saco de especiarias", w: 6, v: 50 },
  { name: "Esmeraldas",          w: 3, v: 28 },
  { name: "Canhão de bronze",    w: 7, v: 45 },
];

console.log(`\nNavio com capacidade de ${capacidade} kg\n`);
itens.forEach((it, i) => console.log(`  [${i}] ${it.name.padEnd(20)} ${String(it.w).padStart(2)} kg  ${String(it.v).padStart(3)} dobrões`));

const inicio = process.hrtime.bigint();
const r = mochila(itens, capacidade);
const ms = Number(process.hrtime.bigint() - inicio) / 1e6;

console.log("\nTabela da programação dinâmica  T[item][capacidade]:\n");
const cab = "".padEnd(22) + [...Array(capacidade + 1).keys()].map(c => String(c).padStart(4)).join("");
console.log(cab);
r.tabela.forEach((linha, i) => {
  const nome = i === 0 ? "(nenhum)" : itens[i - 1].name;
  console.log(nome.padEnd(22) + linha.map(x => String(x).padStart(4)).join(""));
});

let peso = 0;
console.log("\nCarga ótima:");
r.escolhidos.forEach(i => { peso += itens[i].w; console.log(`  + ${itens[i].name} (${itens[i].w} kg, ${itens[i].v} dobrões)`); });
console.log(`\nTotal: ${r.melhorValor} dobrões usando ${peso}/${capacidade} kg  (calculado em ${ms.toFixed(3)} ms)\n`);
