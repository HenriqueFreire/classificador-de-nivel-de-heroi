export function classificarNivel(xp) {
  if (typeof xp !== "number" || !Number.isFinite(xp) || xp < 0) {
    throw new RangeError("A experiência (XP) deve ser um número maior ou igual a zero.");
  }

  if (xp <= 1000) {
    return "Ferro";
  } else if (xp <= 2000) {
    return "Bronze";
  } else if (xp <= 5000) {
    return "Prata";
  } else if (xp <= 7000) {
    return "Ouro";
  } else if (xp <= 8000) {
    return "Platina";
  } else if (xp <= 9000) {
    return "Ascendente";
  } else if (xp <= 10000) {
    return "Imortal";
  } else {
    return "Radiante";
  }
}

export function formatarSaida(nome, xp) {
  const nivel = classificarNivel(xp);
  return `O Herói de nome ${nome} está no nível de ${nivel}`;
}
