/* =============================================================
   05-Loops / 05-for-of-for-in / Q01
   ============================================================= */

// ---- QUESTION ----
// What does `for...of` give you on each iteration?

// ---- BEKKHA (Bangla) ----
// VALUE dey — index noy. Tai array ghorate eta sobcheye porishkar.
// Index-er dorkar na thakle eta-i use koro: kono length, kono i++, kono
// off-by-one bug.

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];

for (const currentFruit of fruitList) {
  console.log("fruit:", currentFruit);
}

// Purono classic for-er sathe milao:
for (let index = 0; index < fruitList.length; index++) {
  console.log("index diye:", fruitList[index]);
}

// ---- OUTPUT ----
// fruit: apple
// fruit: banana
// fruit: mango
// index diye: apple
// index diye: banana
// index diye: mango

// ---- UTTOR (short answer) ----
// for...of value dey. Array-r jonno sobcheye porishkar loop.
