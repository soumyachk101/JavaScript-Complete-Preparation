/* =============================================================
   09-Objects / 03-object-static-methods / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the exact shape of the value returned by Object.entries()?

// ---- BEKKHA (Bangla) ----
// Object.entries(obj) dey array of array. Prottek bhitorer array-te thik duita
// jinis: [key, value]. Tai entries[0][0] = prothom key, entries[0][1] = prothom value.
// Ei structure-tai Map, fromEntries ar destructuring loop-er sathe fit kore.
// Key sob somoy string hobe, value ja chilo tai thakbe.

// ---- CODE ----
const bookStock = {
  novel: 12,
  comic: 5,
};

const stockEntries = Object.entries(bookStock);
console.log("entries =", stockEntries);
console.log("prothom pair =", stockEntries[0]);
console.log("prothom key =", stockEntries[0][0]);
console.log("prothom value =", stockEntries[0][1]);
console.log("prottek pair-er length =", stockEntries.map((pair) => pair.length));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// entries dey [[key, value], ...] - array of two-item array.
