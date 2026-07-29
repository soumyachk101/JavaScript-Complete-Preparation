/* =============================================================
   05-Loops / 01-for-loop / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you loop over an array using a classic for loop with an index?

// ---- BEKKHA (Bangla) ----
// Array-r index 0 theke shuru hoy ar shesh index = length - 1.
// Tai condition hobe index < array.length (<= dile shesh-e undefined pabe).

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];

for (let index = 0; index < fruitList.length; index++) {
  console.log(index, "->", fruitList[index]);
}

// Bhul version (dekho ki hoy):
for (let index = 0; index <= fruitList.length; index++) {
  if (index === fruitList.length) console.log("BHUL:", fruitList[index]);
}

// ---- OUTPUT ----
// 0 -> apple
// 1 -> banana
// 2 -> mango
// BHUL: undefined

// ---- UTTOR (short answer) ----
// index = 0 theke index < length porjonto. <= dile undefined pabe.
