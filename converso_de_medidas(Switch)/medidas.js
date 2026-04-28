const valor = parseFloat(prompt("Digite o valor a ser convertido:"));
const unidadeOrigem = prompt(
  "Digite a unidade de origem (mm, cm, dm, m, dam, hm, km):"
).toLowerCase().trim();
const unidadeDestino = prompt(
  "Digite a unidade de destino (mm, cm, dm, m, dam, hm, km):"
).toLowerCase().trim();

let  fatorOrigem, fatorDestino;

//origem
switch (unidadeOrigem) {
  case "mm":
     fatorOrigem = 0.001;
    break;
  case "cm":
     fatorOrigem = 0.01;
    break;
  case "dm":
     fatorOrigem = 0.1;
    break;
  case "m":
     fatorOrigem = 1;
    break;
  case "dam":
     fatorOrigem = 10;
    break;
  case "hm":
     fatorOrigem = 100;
    break;
  case "km":
     fatorOrigem = 1000;
    break;
  default:
    alert("Unidade de origem inválida.");
    throw new Error("Unidade de origem inválida.");
}


//destino

switch (unidadeDestino) {
  case "mm": 
  fatorDestino = 0.001;
  break;
  case "cm":
  fatorDestino = 0.01;
  break;
  case "dm":
    fatorDestino = 0.1;
    break;
  case "m": 
     fatorDestino = 1; 
     break;
  case "dam": 
      fatorDestino = 10; 
    break;
  case "hm":
     fatorDestino = 100; 
     break;
  case "km":
     fatorDestino = 1000; 
     break;
  default:
    alert("Unidade de destino inválida");
}

if ( fatorOrigem && fatorDestino) {
  const resultado = (valor *  fatorOrigem) / fatorDestino;
  alert(`${valor} ${unidadeOrigem} é igual a ${resultado} ${unidadeDestino}`);
}