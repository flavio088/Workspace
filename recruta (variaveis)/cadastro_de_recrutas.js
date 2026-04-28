const nome = prompt("Digite o nome do recruta:");
const sobrenome = prompt("Digite o sobrenome do recruta:");
const estudo = prompt("Digite o estudo do recruta:");
const anoNascimento = parseInt(prompt("Digite o ano de nascimento do recruta:"));

const idade = 2026 - anoNascimento;

alert(`Recruta cadastrado com sucesso:\n\n` +
      `Nome: ${nome} ${sobrenome}\n` +
      `Curso: ${estudo}\n` +
      `Idade: ${idade} anos`);