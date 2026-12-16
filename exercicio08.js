// Sistema de autentificação
const entrada = require('readline-sync');

const usuario = entrada.question("Digite o nome de usuario: ");
const senha = entrada.question("Digite a senha: ");

while (usuario !== "admin" || senha !== "1234") {
  console.log("Acesso Negado. Tente novamente.");
  usuario = entrada.question("Digite o nome de usuario: ");
  senha = entrada.question("Digite a senha: ");
}
console.log("Acesso Permitido.");









// const usuario = entrada.question("Digite o nome de usuário: ");
// const senha = entrada.question("Digite a senha: ");

// if (usuario === "admin" && senha === "1234") {
//   console.log("Acesso Permitido.");
// } else {
//   console.log("Bloqueio.");
// }
