/* =============================================================
   04-Conditionals / 05-switch-statement / Q06
   ============================================================= */

// ---- QUESTION ----
// Does switch use loose equality (==) or strict equality (===) when it compares
// the value with each case?

// ---- BEKKHA (Bangla) ----
// Switch sob somoy strict equality (===) use kore, kono type coercion hoy na.
// Tai string "1" kokhono number 1 case-er sathe match korbe na.
// Prompt ba input field theke asha value string hoy -> ei bug khub common.
// Fix: Number(value) diye convert koro, othoba case-e string value lekho.

// ---- CODE ----
const inputValue = "1";
console.log("inputValue =", inputValue, "| typeof =", typeof inputValue);
console.log('"1" == 1 ->', inputValue == 1);
console.log('"1" === 1 ->', inputValue === 1);

switch (inputValue) {
  case 1:
    console.log("number case 1 match korlo");
    break;
  default:
    console.log("match holo na -> default chollo (switch === use kore)");
}

const convertedValue = Number(inputValue);
console.log("convertedValue =", convertedValue, "| typeof =", typeof convertedValue);
switch (convertedValue) {
  case 1:
    console.log("convert korar por number case 1 match korlo");
    break;
  default:
    console.log("ekhono match holo na");
}

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Switch === diye compare kore, tai "1" ar 1 alada.
// Age Number() diye type thik koro, tar por switch chalao.
