/* =============================================================
   04-Conditionals / 06-logical-operators / Q06
   ============================================================= */

// ---- QUESTION ----
// What does it mean that `||` short circuits, and how can you prove that the
// right hand side is skipped when the left hand side is truthy?

// ---- BEKKHA (Bangla) ----
// || bam pash age dekhe. Bam pash truthy hole uttor pakka, dan pash skip.
// Bam pash falsy hole tobe-i dan pash evaluate hoy.
// Ei niyom kaje lage jokhon dan pash expensive ba slow kaj kore.
// Proof abar sei-i: dan pash-er function-er log chapche ki na dekho.

// ---- CODE ----
function loadFromServer(cacheKey) {
  console.log("  loadFromServer() cholchhe for", cacheKey);
  return "server-value";
}

let cachedValue = "cached-value";
console.log("cachedValue =", cachedValue);
console.log("result =", cachedValue || loadFromServer("profile"));
console.log("server call hoy ni karon bam pash truthy chhilo");

cachedValue = "";
console.log("cachedValue is an empty string");
console.log("result =", cachedValue || loadFromServer("profile"));

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// || er bam pash truthy hole dan pash chole na, bam pash-er value-i return hoy.
