# Classificador de Nível de Herói

Projeto desenvolvido para o desafio **Classificador de Nível de Herói** da **Formação Lógica de Programação** da [DIO](https://www.dio.me/).

## Objetivo

Classificar o nível de um herói com base na quantidade de experiência (**XP**) informada, utilizando:

- Variáveis
- Operadores
- Laços de repetição (`do...while`)
- Estruturas de decisão (`if / else if / else`)

## Regras de classificação

| Faixa de XP | Nível |
| :--- | :--- |
| `<= 1.000` | Ferro |
| `1.001` a `2.000` | Bronze |
| `2.001` a `5.000` | Prata |
| `5.001` a `7.000` | Ouro |
| `7.001` a `8.000` | Platina |
| `8.001` a `9.000` | Ascendente |
| `9.001` a `10.000` | Imortal |
| `>= 10.001` | Radiante |

> **Observação:** o enunciado original deixa o valor exato `1.000` sem faixa explícita (`< 1.000` para Ferro e `1.001`–`2.000` para Bronze). Esta implementação trata `<= 1.000` como **Ferro** para evitar lacunas.

### Formato de saída

```text
O Herói de nome {nome} está no nível de {nivel}
```

## Estrutura do projeto

```text
.
├── Dockerfile
├── .dockerignore
├── .gitignore
├── package.json
├── src/
│   ├── classifier.js
│   └── index.js
└── test/
    └── classifier.test.js
```

## Como executar

### Com Docker

```bash
docker build -t classificador-de-nivel-de-heroi .
docker run --rm -it classificador-de-nivel-de-heroi
```

### Com Node.js (local)

Requer Node.js >= 20.

```bash
npm start
```

### Executar testes

```bash
npm test
```

## Exemplo de uso

```text
Digite o nome do herói: Aragorn
Digite a quantidade de XP: 8500
O Herói de nome Aragorn está no nível de Ascendente

Deseja classificar outro herói? (s/n): n
```
