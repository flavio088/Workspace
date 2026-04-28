let saldo = 0;
let opcao;
let extrato = [];


do {

    let opcao = prompt("Bem-vindo ao Flavio Pay! \n\n Saldo: R$ " + saldo.toFixed(2) + " \n\n O que deseja fazer? \n1 - Depositar \n2 - Sacar \n3 - Mostrar extrato \n4 - Sair");

    switch (opcao) {
        case "1":
            let valorDeposito = prompt("Digite o valor a ser depositado:");

            if (valorDeposito === null) {
                alert("Depósito cancelado.");
                break;
            }

            valorDeposito = parseFloat(valorDeposito);

            if (isNaN(valorDeposito) || valorDeposito <= 0) {
                alert("Valor inválido. Insira um número positivo.");
            } else {
                saldo += valorDeposito;
                extrato.push("Depósito: + R$ " + valorDeposito.toFixed(2));
                alert("Depósito realizado com sucesso!\nNovo saldo: R$ " + saldo.toFixed(2));
            }
            break;
        case "2":
            let valorSaque = prompt("Digite o valor que deseja sacar:");

            if (valorSaque === null) {
                alert("Saque cancelado.");
                break;
            }

            valorSaque = parseFloat(valorSaque);

            if (isNaN(valorSaque) || valorSaque <= 0) {
                alert("Valor inválido.");
            } else if (valorSaque > saldo) {
                alert("Saldo insuficiente!");
            } else {
                saldo -= valorSaque;
                extrato.push("Saque: - R$ " + valorSaque.toFixed(2));
                alert("Saque realizado com sucesso!\nNovo saldo: R$ " + saldo.toFixed(2));
            }
            break;
        case "3":
            if (extrato.length === 0) {
                alert("Nenhuma transação realizada.");
            } else {
                alert("=== EXTRATO ===\n\n" + extrato.join("\n") +
                    "\n\nSaldo atual: R$ " + saldo.toFixed(2));
            }
            break;

        case "4":
            alert("Obrigado por usar o Flavio Pay! Até a próxima.");
            break;
    }

} while (opcao !== "4");