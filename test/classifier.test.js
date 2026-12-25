import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { classificarNivel, formatarSaida } from "../src/classifier.js";

describe("classificarNivel", () => {
  const casos = [
    [0, "Ferro"],
    [999, "Ferro"],
    [1000, "Ferro"],
    [1001, "Bronze"],
    [2000, "Bronze"],
    [2001, "Prata"],
    [5000, "Prata"],
    [5001, "Ouro"],
    [7000, "Ouro"],
    [7001, "Platina"],
    [8000, "Platina"],
    [8001, "Ascendente"],
    [9000, "Ascendente"],
    [9001, "Imortal"],
    [10000, "Imortal"],
    [10001, "Radiante"],
    [50000, "Radiante"],
  ];

  for (const [xp, esperado] of casos) {
    it(`XP ${xp} -> ${esperado}`, () => {
      assert.equal(classificarNivel(xp), esperado);
    });
  }

  it("rejeita XP negativo ou inválido", () => {
    assert.throws(() => classificarNivel(-1), RangeError);
    assert.throws(() => classificarNivel(NaN), RangeError);
    assert.throws(() => classificarNivel(Infinity), RangeError);
    assert.throws(() => classificarNivel("1000"), RangeError);
  });
});

describe("formatarSaida", () => {
  it("formata exatamente conforme o enunciado da DIO", () => {
    assert.equal(
      formatarSaida("Aragorn", 8500),
      "O Herói de nome Aragorn está no nível de Ascendente"
    );
  });
});
