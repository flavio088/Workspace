const enter1 = prompt("Digite o primeiro número:");
const enter2 = prompt("Digite o segundo número:");

const num1 = parseFloat(enter1);
const num2 = parseFloat(enter2);

const sum = num1 + num2;
const difference = num1 - num2;
const product = num1 * num2;
const quotient = num1 / num2;

alert(`Resultados:

Soma: ${sum}
Subtração: ${difference}
Multiplicação: ${product}
Divisão: ${quotient}`);
  