/* =============================================================
   07-Arrays / 02-add-and-remove / Q04
   ============================================================= */

// ---- QUESTION ----
// A VIP customer arrives and must be placed at the front of the waiting queue.
// Use unshift() and show both the returned value and the updated queue.

// ---- BEKKHA (Bangla) ----
// unshift() array-er SAMNE (index 0 te) notun item boshay.
// push()-er moto-i eta notun LENGTH return kore, array return kore na.
// Sohoj mone rakhar niyom: push/unshift -> number dey, pop/shift -> value dey.
// unshift() korle purano sob item ek ghor pichone shift hoye jay, index bere jay.
// Original array mutate hoy, tai notun variable banano lagbe na.

// ---- CODE ----
const customerQueue = ["Karim", "Jamal"];
console.log("Start customerQueue ->", customerQueue);

const newLength = customerQueue.unshift("VIP-Sadia");

console.log("unshift() returned ->", newLength);
console.log("After unshift customerQueue ->", customerQueue);
console.log("Index of Karim now ->", customerQueue.indexOf("Karim"));

// ---- OUTPUT ----
// Start customerQueue -> [ 'Karim', 'Jamal' ]
// unshift() returned -> 3
// After unshift customerQueue -> [ 'VIP-Sadia', 'Karim', 'Jamal' ]
// Index of Karim now -> 1

// ---- UTTOR (short answer) ----
// unshift() samne add kore ar notun length return kore.
// Baki item gulor index ek kore bere jay.
