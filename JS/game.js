let dinheiro = 0;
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
return { nome: nome, capacidadeCaixas: capacidade, caixas: [], vendedor: null };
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
