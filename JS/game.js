
const produtos = {
banana: { nome: "Banana", tipo: "fruta",  custo: 2, preco: 4, precoConjunto: 5 },
tomate: { nome: "Tomate", tipo: "legume", custo: 3, preco: 6, precoConjunto: 7 },
alface: { nome: "Alface", tipo: "folha",  custo: 1, preco: 3, precoConjunto: 8 },
peixe: {nome: "Peixe", tipo: "carne", custo: 5, preco: 10, precoConjunto: 11}
};

function criarCaixa(idProduto, quantidade) {
return { produto: idProduto, quantidade: quantidade };
}

function criarBarraca(nome, capacidade = 2) {
  return { nome, capacidadeCaixas: capacidade, caixas: [], vendedor: null, fila: [] };
}

function adicionarCaixa(barraca, caixa) {
if (barraca.caixas.length >= barraca.capacidadeCaixas) {
return false;
}
barraca.caixas.push(caixa);
return true;
}

function temProdutosIguais(barraca) {
const caixas = barraca.caixas;
return caixas.length === barraca.capacidadeCaixas && caixas.every(c => c.produto === caixas[0].produto);
}

function precoDeVenda(barraca, idProduto) {
const produto = produtos[idProduto];
return temProdutosIguais(barraca) ? produto.precoConjunto : produto.preco;
}

let dinheiro = 100;
const popularidade = Object.fromEntries(Object.keys(produtos).map(id => [id, 0]));
const barracas = [];
const CHANCE_CHEGADA = 0.6;

function criarVendedor(nome, ticksPorVenda) {
  return { nome, ticksPorVenda, progresso: 0 };
}

function barracaTemEstoque(barraca, idProduto) {
  return barraca.caixas.some(c => c.produto === idProduto && c.quantidade > 0);
}

function chegarCliente() {
  const ids = Object.keys(produtos);
  const produto = ids[Math.floor(Math.random() * ids.length)];
  const candidatas = barracas.filter(b => b.vendedor && barracaTemEstoque(b, produto));
  if (candidatas.length === 0) return;  // cliente desiste
  candidatas.sort((a, b) => a.fila.length - b.fila.length);
  candidatas[0].fila.push({ produto });
}

function atender(barraca) {
  const v = barraca.vendedor;
  if (!v || barraca.fila.length === 0) return;
  v.progresso++;
  if (v.progresso < v.ticksPorVenda) return;
  v.progresso = 0;

  const cliente = barraca.fila.shift();
  const caixa = barraca.caixas.find(c => c.produto === cliente.produto && c.quantidade > 0);
  if (!caixa) return;  // o estoque acabou enquanto ele esperava
  caixa.quantidade--;
  dinheiro += precoDeVenda(barraca, cliente.produto);
  popularidade[cliente.produto]++;
}

function tick() {
  if (Math.random() < CHANCE_CHEGADA) chegarCliente();
  barracas.forEach(atender);
  renderizar();
}

function renderizar() {
  document.getElementById("dinheiro").textContent = dinheiro;
  document.getElementById("feira").innerHTML = barracas.map(b => `
    <div>
      <strong>${b.nome}</strong> (${b.vendedor ? b.vendedor.nome : "sem vendedor"}) | fila: ${b.fila.length}<br>
      ${b.caixas.map(c => `${produtos[c.produto].nome}: ${c.quantidade}`).join(" | ")}
    </div>`).join("");
}

const b1 = criarBarraca("Barraca do Centro");
adicionarCaixa(b1, criarCaixa("banana", 30));
adicionarCaixa(b1, criarCaixa("peixe", 30));
b1.vendedor = criarVendedor("Zé", 2);
barracas.push(b1);

setInterval(tick, 1000);