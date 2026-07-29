/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q04
   ============================================================= */

// ---- QUESTION ----
// Why is the string "0" truthy when the number 0 is falsy, and what bug does
// this cause when reading values from a form or from localStorage?

// ---- BEKKHA (Bangla) ----
// Number 0 falsy, karon 0 mane "kichu nei".
// Kintu string "0" holo ek-ta character wala string -> length 1 -> truthy.
// String-er truthiness sudhu length dekhe, bhitorer maane dekhe na.
// Form input, URL query, localStorage sob somoy STRING dey.
// Tai "0" ashle if (value) true hoye jabe, jeta onek somoy bug.
// Thik upay: Number(value) kore tarpor compare kora.

// ---- CODE ----
const numberZero = 0;
const stringZero = "0";

console.log("numberZero =", numberZero, "-> Boolean =", Boolean(numberZero));
console.log("stringZero =", JSON.stringify(stringZero), "-> Boolean =", Boolean(stringZero));

const stockFromForm = "0";
if (stockFromForm) {
  console.log("Bhul way -> if (stockFromForm) true bolche, stock ache mone korche");
}

const stockAsNumber = Number(stockFromForm);
console.log("stockAsNumber =", stockAsNumber, "-> Boolean =", Boolean(stockAsNumber));
if (stockAsNumber > 0) {
  console.log("Thik way -> stock ache");
} else {
  console.log("Thik way -> stock shesh (0)");
}

// ---- OUTPUT ----
// numberZero = 0 -> Boolean = false
// stringZero = "0" -> Boolean = true
// Bhul way -> if (stockFromForm) true bolche, stock ache mone korche
// stockAsNumber = 0 -> Boolean = false
// Thik way -> stock shesh (0)

// ---- UTTOR (short answer) ----
// "0" ek-ta non-empty string tai truthy, kintu number 0 falsy.
// String input-ke age Number() diye convert koro, tarpor compare koro.
