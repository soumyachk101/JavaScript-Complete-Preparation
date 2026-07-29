/* =============================================================
   04-Conditionals / 01-if-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// What happens when you call a function inside an `if` condition, and why
// can that be dangerous if the function has side effects?

// ---- BEKKHA (Bangla) ----
// Condition-e function call likhle function ta CHOLÉ, ar tar return value
// condition hisebe kaj kore.
// Somossa: function jodi kichhu bodlay (counter barano, log lekha, API call),
// tahole prottek bar condition check korlei sei kaj ta abar hoy.
// && ba || diye jog korle ek line-ei function duibar-o call hote pare.
// Bhalo obhyash: ekbar call kore result ekta variable-e rakho, tarpor check koro.

// ---- CODE ----
let checkCount = 0;

function isEligible(userAge) {
  checkCount = checkCount + 1;
  console.log("isEligible() call holo, checkCount =", checkCount);
  return userAge >= 18;
}

if (isEligible(20)) {
  console.log("20 boyosh -> eligible");
}

if (isEligible(15)) {
  console.log("Ei line chhapbe na");
}

if (isEligible(20) && isEligible(30)) {
  console.log("Duitoi eligible, kintu function duibar chollo");
}

console.log("Ekhon porjonto mot call:", checkCount);

const eligibleResult = isEligible(40);
if (eligibleResult) {
  console.log("Ekbar call kore result variable-e rakha i bhalo obhyash");
}
console.log("Shesh checkCount =", checkCount);

// ---- OUTPUT ----
// isEligible() call holo, checkCount = 1
// 20 boyosh -> eligible
// isEligible() call holo, checkCount = 2
// isEligible() call holo, checkCount = 3
// isEligible() call holo, checkCount = 4
// Duitoi eligible, kintu function duibar chollo
// Ekhon porjonto mot call: 4
// isEligible() call holo, checkCount = 5
// Ekbar call kore result variable-e rakha i bhalo obhyash
// Shesh checkCount = 5

// ---- UTTOR (short answer) ----
// Condition-e function likhle seta cholé ar tar return value condition hoy.
// Side effect thakle result ekbar variable-e rekhe tarpor if-e use koro.
