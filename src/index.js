import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { formatarSaida } from "./classifier.js";

async function main() {
  const rl = createInterface({ input, output, terminal: Boolean(input.isTTY) });
  const lines = rl[Symbol.asyncIterator]();

  async function perguntar(texto) {
    output.write(texto);
    const { value, done } = await lines.next();
    if (done) return null;
    return value.trim();
  }

  try {
    let continuar = "s";

    do {
      const nome = await perguntar("Digite o nome do herói: ");
      if (nome === null) break;
      if (!nome) {
        console.log("Nome inválido. Tente novamente.\n");
        continue;
      }

      const xpTexto = await perguntar("Digite a quantidade de XP: ");
      if (xpTexto === null) break;
      const xp = Number(xpTexto);

      if (xpTexto === "" || !Number.isFinite(xp) || xp < 0) {
        console.log("XP inválido. Informe um número maior ou igual a 0.\n");
        continue;
      }

      console.log(formatarSaida(nome, xp) + "\n");

      const resposta = await perguntar("Deseja classificar outro herói? (s/n): ");
      if (resposta === null) break;
      continuar = resposta.toLowerCase();
      console.log();
    } while (continuar === "s" || continuar === "sim");
  } finally {
    rl.close();
  }
}

main();
