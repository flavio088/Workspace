const x = prompt("Digite o nome do primeiro carro ");
const y = prompt("Digite o nome do segundo carro ");

const velocidade1 = parseFloat(prompt("Digite a velocidade do primeiro carro (km/h)"));
const velocidade2 = parseFloat(prompt("Digite a velocidade do segundo carro (km/h)"));

if (velocidade1 > velocidade2) {
    alert("O carro " + x + " é mais rápido que o carro " + y);
} else if (velocidade2 > velocidade1) {
    alert("O carro " + y + " é mais rápido que o carro " + x);
} else {
    alert("Os carros " + x + " e " + y + " têm a mesma velocidade");
}   