// Loja de tecnologia com desconto
const entrada = require('readline-sync');

const valorOriginal = Number(entrada.question("Digite o valor da compra (R$): "));
let Desconto = 0;


if (Number.isNaN(valorOriginal) || valorOriginal < 0) {
  console.log("Valor de compra inválido.");
} else {
  if (valorOriginal >= 500) {
    Desconto = 0.15;
  } else if (valorOriginal >= 300) {
    Desconto = 0.10;
  } else if (valorOriginal >= 100) {
    Desconto = 0.05;
  } else {
    Desconto = 0;
  }


  const desconto = valorOriginal * Desconto;
  const total = valorOriginal - desconto;


  console.log(`\nCompra: R$ ${valorOriginal.toFixed(2)} | Desconto: R$ ${desconto.toFixed(2)}`);
  console.log(`Total: R$ ${total.toFixed(2)}`);
}