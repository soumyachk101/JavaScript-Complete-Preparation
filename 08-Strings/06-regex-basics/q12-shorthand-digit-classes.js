/* =============================================================
   08-Strings / 06-regex-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What do the shorthand classes \d and \D stand for?

// ---- BEKKHA (Bangla) ----
// \d holo [0-9] er shortcut - ekta digit. \D holo tar ulto, mane
// digit CHARA jekono character.
// Boro haater letter mane ULTO - eta \w/\W, \s/\S shob khane ek niyom.
// Ekta digit-er bodole pura number chaile quantifier lagbe: \d+.
// Trap: constructor-e likhle "\\d" dorkar, literal-e /\d/ e ek backslash.

// ---- CODE ----
const orderText = "order 42 ready";

console.log("each digit    ->", JSON.stringify(orderText.match(/\d/g)));
console.log("number chunk  ->", orderText.match(/\d+/)[0]);
console.log("non-digit run ->", JSON.stringify(orderText.match(/\D+/)[0]));
console.log("all non-digit runs ->", JSON.stringify(orderText.match(/\D+/g)));
console.log("\\d same as [0-9] ->", /\d+/.test("42") === /[0-9]+/.test("42"));
console.log("strip digits  ->", orderText.replace(/\d/g, "#"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// \d = [0-9] ekta digit, \D = digit chara jekono character.
