/* =============================================================
   04-Conditionals / 05-switch-statement / Q13
   ============================================================= */

// ---- QUESTION ----
// Why do two different cases that both declare `let` with the same name cause a
// SyntaxError, and how do braces { } around a case body fix it?

// ---- BEKKHA (Bangla) ----
// Puro switch block ek-i block scope share kore, proti case alada scope noy.
// Tai duita case-e ek-i name-e let likhle "already been declared" error hoy.
// Eta parse-time SyntaxError, normal try / catch dhorte pare na.
// Niche kharap code eval() diye string hisebe cholano hoyeche.
// Fix: case-er body-ke { } diye mure dao, tokhon protiti case-er nijer scope hoy.

// ---- CODE ----
const badSwitchCode = [
  'switch ("a") {',
  '  case "a":',
  '    let messageText = "first";',
  '    break;',
  '  case "b":',
  '    let messageText = "second";',
  '    break;',
  '}'
].join("\n");

try {
  eval(badSwitchCode);
} catch (caughtError) {
  console.log("bad code cholé ni");
  console.log("error name:", caughtError.name);
}

// Right way: proti case-er body { } diye alada scope banao
const selectedCase = "b";
switch (selectedCase) {
  case "a": {
    let messageText = "first block-er messageText";
    console.log("case a ->", messageText);
    break;
  }
  case "b": {
    let messageText = "second block-er messageText";
    console.log("case b ->", messageText);
    break;
  }
}
console.log("braces dile duita let-er scope alada hoye jay");

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Puro switch ek block scope, tai same name-e duiti let -> SyntaxError.
// Case body-r chardike { } dile protiti case nijer scope pay.
