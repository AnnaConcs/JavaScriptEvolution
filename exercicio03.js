// Compras na cantina
const entrada = require('readline-sync');

const nomeProduto = entrada.question("Nome do produto: ");
const preco = entrada.questionFloat("Preco: ");
const quantidade = entrada.questionInt("Quantidade: ");

const total = preco * quantidade;
console.log(`O total da compra é: ${total}`);