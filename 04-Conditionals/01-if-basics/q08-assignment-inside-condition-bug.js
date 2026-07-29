/* =============================================================
   04-Conditionals / 01-if-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// What actually happens when you write `if (userAge = 5)` with a single
// equals sign instead of `if (userAge === 5)`?

// ---- BEKKHA (Bangla) ----
// Ekta = mane assignment, tin ta === mane comparison.
// if (userAge = 5) prothome userAge-ke 5 banay, tarpor 5 ta i condition hoy.
// 5 truthy, tai block sob somoy cholé - ar variable-er purono value nosto hoye jay.
// Jodi value 0 boshao, tahole 0 falsy, block kokhono cholé na - equally bhul.
// Mone rakho: condition-e = dekhle sheta prai sob somoy bug.

// ---- CODE ----
let userAge = 30;
console.log("Shuru te userAge =", userAge);

if (userAge = 5) {
  console.log("BUG: block chollo, karon (userAge = 5) 5 return kore ar 5 truthy");
}
console.log("if-er por userAge =", userAge, "-> purono 30 harie gelo");

let orderTotal = 99;
if (orderTotal = 0) {
  console.log("Ei line chhapbe na, karon 0 falsy");
}
console.log("orderTotal ekhon =", orderTotal, "-> eta o chup-chap bodle gelo");

let correctAge = 30;
if (correctAge === 5) {
  console.log("Ei line chhapbe na, === diye thik compare hoyeche");
}
console.log("correctAge ekhono =", correctAge);

// ---- OUTPUT ----
// Shuru te userAge = 30
// BUG: block chollo, karon (userAge = 5) 5 return kore ar 5 truthy
// if-er por userAge = 5 -> purono 30 harie gelo
// orderTotal ekhon = 0 -> eta o chup-chap bodle gelo
// correctAge ekhono = 30

// ---- UTTOR (short answer) ----
// if (userAge = 5) compare kore na, assign kore ar assigned value-take condition banay.
// Compare korte hole sob somoy === lekho.
