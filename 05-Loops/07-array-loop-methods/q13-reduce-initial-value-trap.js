/* =============================================================
   05-Loops / 07-array-loop-methods / Q13
   ============================================================= */

// ---- QUESTION ----
// What happens if you call reduce without an initial value?

// ---- BEKKHA (Bangla) ----
// Initial value na dile reduce prothom element-ke accumulator baniye
// second element theke suru kore. Number sum-e eta thik kaj kore. Kintu
// KHALI array-e initial value chara reduce TypeError throw kore. Ar
// object banate chaile initial value na dile prothom element-i object
// hoye jabe — puro logic bhenge jabe. Tai always initial value dao.

// ---- CODE ----
const numberList = [5, 10, 15];

console.log("Initial soho:", numberList.reduce((acc, cur) => acc + cur, 0));
console.log("Initial chara:", numberList.reduce((acc, cur) => acc + cur));

try {
  const emptyList = [];
  emptyList.reduce((acc, cur) => acc + cur);
} catch (caughtError) {
  console.log("Khali array + no initial ->", caughtError.constructor.name);
  console.log("Message:", caughtError.message);
}

console.log("Khali array + initial:", [].reduce((acc, cur) => acc + cur, 0));

// ---- OUTPUT ----
// Initial soho: 30
// Initial chara: 30
// Khali array + no initial -> TypeError
// Message: Reduce of empty array with no initial value
// Khali array + initial: 0

// ---- UTTOR (short answer) ----
// Initial value always dao — khali array-e na dile TypeError khabe.
