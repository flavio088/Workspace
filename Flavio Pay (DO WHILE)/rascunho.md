# Sistema de Gerenciamento de Saldo

Controle Financeiro

Escreva um programa em javascript que comece perguntando pela quantidade inicial de dinheiro disponível e então mostre na tela essa quantidade juntamente com as opções de adicionar e remover dinheiro e uma opção de sair. Ao clicar na opção de adicionar dinheiro o programa deve perguntar pela quantidade a ser adicionada, somar esse valor com a quantidade inicial e então mostrar novamente o menu com a quantidade de dinheiro e as opções. A opção de remover dinheiro deve fazer o mesmo, porém subtraindo o valor. A opção de sair deve encerrar o programa.

## Objetivo
Criar um programa em JavaScript que gerencie um saldo financeiro, permitindo depositar, sacar, visualizar extrato e sair.

---

## Etapa 1: Início
- Perguntar ao usuário a quantidade inicial de dinheiro disponível.

---

## Etapa 2: Menu Principal
Exibir na tela:

Bem-vindo, Cliente  
Saldo: R$ XXXX,XX  

1. Depositar  
2. Sacar  
3. Mostrar extrato  
4. Sair  

---

## Etapa 3: Depositar
- Perguntar:
  Qual a quantidade você deseja depositar na conta?

- Opções:
  - Cancelar → voltar ao menu
  - Confirmar → somar ao saldo

- Após confirmar:
  - Atualizar saldo
  - Voltar ao menu principal

---

## Etapa 4: Sacar
- Perguntar:
  Quanto deseja sacar?

- Mostrar saldo atual

- Opções:
  - Cancelar → voltar ao menu
  - Confirmar → subtrair do saldo

- Regras:
  - Se houver saldo suficiente:
    - Realizar saque
    - Atualizar saldo
    - Voltar ao menu
  - Se não houver saldo suficiente:
    - Mostrar: "Saldo insuficiente"
    - Voltar ao menu principal

---

## Etapa 5: Mostrar Extrato
- Exibir histórico de depósitos e saques realizados

---

## Etapa 6: Sair
- Exibir mensagem:
  Encerrando o sistema...
- Finalizar o programa

---

## Fluxo Geral
1. Solicitar saldo inicial  
2. Exibir menu  
3. Executar ação escolhida  
4. Retornar ao menu até escolher sair  