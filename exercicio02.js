// // Calculadora Básica
const entrada = require('readline-sync');

const n1 = entrada.questionFloat("Primeiro Numero: ");
const n2 = entrada.questionFloat("Segundo Numero: ");

const soma = n1 + n2 ;
console.log(`A soma dos numeros é ${soma} `);

const n3 = entrada.questionFloat("Primeiro Numero: ");
const n4 = entrada.questionFloat("Segundo Numero: ");

const subtracao = n3 - n4 ;

console.log(`A subtracao dos numeros é ${subtracao} `);

const n5 = entrada.questionFloat("Primeiro Numero: ");
const n6 = entrada.questionFloat("Segundo Numero: ");

const multiplicacao = n5 * n6 ;

console.log(`A multiplicacao dos numeros é ${multiplicacao} `);

const n7 = entrada.questionFloat("Primeiro Numero: ");
const n8 = entrada.questionFloat("Segundo Numero: ");

const divisao = n7 / n8 ;

console.log(`A divisao dos numeros é ${divisao} `);

const n9 = entrada.questionFloat("Primeiro Numero: ");
const n10 = entrada.questionFloat("Segundo Numero: ");

const resto = n9 % n10;

console.log(`O resto dos numeros é ${resto} `);
