const ataque = parseInt(prompt("Digite o valor do ataque:"));
const defesa = parseInt(prompt("Digite o valor da defesa:"));
let hp = parseInt(prompt("Digite o valor do HP:"));
const escudo = parseInt(prompt("Possui escudo? (1 para sim, 0 para não)"));

let dano = 0;

if (ataque > defesa && escudo === 0) {
    dano = ataque - defesa;
} else if (ataque > defesa && escudo === 1) {
    dano = (ataque - defesa) / 2;
} else if (ataque <= defesa) {
    dano  = 0;
}



alert(`O dano causado é: ${dano}\nO HP restante é: ${hp - dano}`);



