export const ATTRIBUTES = [
  ["INT", "Inteligência"], ["REF", "Reflexos"], ["DEX", "Destreza"], ["TECH", "Técnica"], ["COOL", "Frieza"],
  ["WILL", "Vontade"], ["LUCK", "Sorte"], ["MOVE", "Movimento"], ["BODY", "Corpo"], ["EMP", "Empatia"]
];

export function rollSkill({ attribute = 0, level = 0, modifier = 0, random = Math.random } = {}) {
  const d10 = () => Math.floor(random() * 10) + 1;
  const first = d10();
  const extra = first === 10 || first === 1 ? d10() : null;
  const total = Number(attribute || 0) + Number(level || 0) + Number(modifier || 0) + first + (first === 10 ? extra : first === 1 ? -extra : 0);
  return { first, extra, total, critical: first === 10 ? "sucesso" : first === 1 ? "falha" : null };
}

export function makeCharacter(id = crypto.randomUUID()) {
  const attributes = Object.fromEntries(ATTRIBUTES.map(([key]) => [key, 0]));
  return {
    id, name: "Nova ficha", handle: "", role: "", age: "", pronouns: "", appearance: "", lifepath: "", roleAbility: "",
    attributes, hp: { current: 0, max: 0 }, humanity: { current: 0, max: 0 }, luck: { current: 0, max: 0 },
    armor: { head: 0, body: 0, notes: "" }, weapons: [], equipment: [], skills: [], notes: ""
  };
}

export function validBackup(data) {
  return Boolean(data && data.format === "cyberpunk-red-mobile-sheet" && data.version === 1 && Array.isArray(data.characters) && data.characters.every(c => c && typeof c.id === "string" && typeof c.name === "string"));
}
