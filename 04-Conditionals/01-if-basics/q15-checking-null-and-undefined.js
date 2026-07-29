/* =============================================================
   04-Conditionals / 01-if-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you safely check for null and undefined in an `if` condition, and
// what does the special `value == null` check cover?

// ---- BEKKHA (Bangla) ----
// null mane "icche kore khali rakha", undefined mane "value-i set hoyni".
// === null sudhu null dhorbe, === undefined sudhu undefined dhorbe.
// == null ekta bikhyato exception: eta null ar undefined DUTOI dhore,
// ar onnyo kono value (0, "", false) dhore na. Tai eta safe ar chhoto.
// Rule: sudhu ei ek jaygay == cholé, baki sob jaygay === lekho.

// ---- CODE ----
const userEmail = null;
let userPhone;
const userCity = "Kolkata";

console.log("userEmail =", userEmail);
console.log("userPhone =", userPhone);
console.log("userEmail == null ->", userEmail == null);
console.log("userPhone == null ->", userPhone == null);
console.log("userCity == null ->", userCity == null);
console.log("0 == null ->", 0 == null);

if (userEmail === null) {
  console.log("userEmail nirdishto bhabe null");
}

if (userPhone === undefined) {
  console.log("userPhone nirdishto bhabe undefined");
}

if (userEmail == null) {
  console.log("== null diye null ar undefined dutoi ek sathe dhora pore");
}

if (userCity != null) {
  console.log("userCity ache:", userCity);
}

// ---- OUTPUT ----
// userEmail = null
// userPhone = undefined
// userEmail == null -> true
// userPhone == null -> true
// userCity == null -> false
// 0 == null -> false
// userEmail nirdishto bhabe null
// userPhone nirdishto bhabe undefined
// == null diye null ar undefined dutoi ek sathe dhora pore
// userCity ache: Kolkata

// ---- UTTOR (short answer) ----
// === null ar === undefined alada alada dhore, kintu == null dutoi dhore.
// 0 ba "" == null-e dhora pore na, tai ei check ta safe.
