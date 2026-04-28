const turista = prompt("Qual é o seu nome?")
let vistiou = prompt("Você já visitou alguma cidade? (sim/não)").toLowerCase().trim();
let cidades = []

while (vistiou === "sim") {
    const cidade = prompt("Qual cidade você visitou?")
    cidades.push(cidade)
    vistiou = prompt("Você já visitou alguma outra cidade? (sim/não)").toLowerCase().trim();
}

alert(`Turista: ${turista}\nCidades visitadas: ${cidades.join(", ")}`)