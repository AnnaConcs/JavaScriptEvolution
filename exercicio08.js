// Sistema de autentificação
const entrada = require('readline-sync');

const usuario = entrada.question("Digite o nome de usuário: ");
const senha = entrada.question("Digite a senha: ");

if (usuario === "admin" && senha === "123456") {
  console.log("Autenticação bem-sucedida!");
} else {
  console.log("Nome de usuário ou senha incorretos.");
}
