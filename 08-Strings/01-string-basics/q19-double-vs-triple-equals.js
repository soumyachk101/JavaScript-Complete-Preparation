/* =============================================================
   08-Strings / 01-string-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// How do == and === behave differently when comparing strings with other values?

// ---- BEKKHA (Bangla) ----
// === age type miliye dekhe, type alada hole sathe sathe false.
// == age type convert kore tarpor compare kore, tai "5" == 5 true ashe.
// Duita string-er khetre duitai ek-i result dey, karon type already same.
// Trap holo: "0" == false o true ashe, ja logic bug toiri kore.
// Tai default-e always === use kora uchit.

// ---- CODE ----
const textFive = "5";
const numberFive = 5;

console.log('"5" == 5 ->', textFive == numberFive);
console.log('"5" === 5 ->', textFive === numberFive);
console.log('"abc" == "abc" ->', "abc" == "abc");
console.log('"abc" === "abc" ->', "abc" === "abc");
console.log('"0" == false ->', "0" == false);
console.log('"0" === false ->', "0" === false);
console.log('" " == 0 ->', " " == 0);
console.log('"Abc" === "abc" ->', "Abc" === "abc");

// ---- OUTPUT ----
// "5" == 5 -> true
// "5" === 5 -> false
// "abc" == "abc" -> true
// "abc" === "abc" -> true
// "0" == false -> true
// "0" === false -> false
// " " == 0 -> true
// "Abc" === "abc" -> false

// ---- UTTOR (short answer) ----
// == convert kore compare kore, === type-o meleye; always === use koro.
