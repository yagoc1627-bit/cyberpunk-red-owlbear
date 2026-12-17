import test from "node:test";
import assert from "node:assert/strict";
import { ATTRIBUTES, makeCharacter, rollSkill, validBackup } from "./sheet-utils.js";
const fixed = (...values) => { let i=0; return () => ((values[i++] ?? 1)-0.1)/10; };

test("inclui os dez atributos oficiais usados na ficha", () => {
  assert.deepEqual(ATTRIBUTES.map(([key])=>key), ["INT","REF","DEX","TECH","COOL","WILL","LUCK","MOVE","BODY","EMP"]);
  assert.equal(Object.keys(makeCharacter("test").attributes).length, 10);
});
test("teste normal soma d10, atributo, nível e modificador", () => {
  assert.deepEqual(rollSkill({attribute:4,level:3,modifier:2,random:fixed(6)}), {first:6,extra:null,total:15,critical:null});
});
test("10 natural adiciona um único d10, sem cascata", () => {
  assert.deepEqual(rollSkill({attribute:4,level:3,modifier:2,random:fixed(10,5,10)}), {first:10,extra:5,total:24,critical:"sucesso"});
});
test("1 natural subtrai um único d10, sem cascata", () => {
  assert.deepEqual(rollSkill({attribute:4,level:3,modifier:2,random:fixed(1,7,10)}), {first:1,extra:7,total:3,critical:"falha"});
});
test("aceita formato de backup próprio e rejeita outro formato", () => {
  const character=makeCharacter("id");
  assert.equal(validBackup({format:"cyberpunk-red-mobile-sheet",version:1,characters:[character]}),true);
  assert.equal(validBackup({format:"other",version:1,characters:[character]}),false);
});
