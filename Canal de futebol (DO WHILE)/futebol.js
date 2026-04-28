let canal;

do {
    canal = prompt(
        "=== MENU INTERATIVO ===\n" +
        "1 - ATLETICO DE MADRID x BARCELONA\n" +
        "2 - LIVERPOOL x PSG\n" +
        "3 - BAYERN x REAL MADRID\n" +
        "4 - ARSENAL x SPORTING\n" +
        "5 - Encerrar\n\n" +
        "Escolha uma opção:")

    switch (canal) {
        case "1":
        case "2":
        case "3":
        case "4":
            let jogo;

            if (canal === "1") jogo = "ATLETICO DE MADRID x BARCELONA";
            if (canal === "2") jogo = "LIVERPOOL x PSG";
            if (canal === "3") jogo = "BAYERN x REAL MADRID";
            if (canal === "4") jogo = "ARSENAL x SPORTING";

            let decisao;
            do {
                alert("Transmitindo: " + jogo);

                decisao = prompt(
                    "(Tela de Decisão)\n\n" +
                    "Deseja trocar de jogo?\n" +
                    "Digite 'sim' ou 'não':"
                ).toLowerCase();
            } while (decisao.toLowerCase() !== "sim");
            break;

        case "5":
            alert("Encerrando o programa...");
            break;

        default:
            alert("Opção inválida. Por favor, escolha uma opção válida.");
    }

} while (canal !== "5");
