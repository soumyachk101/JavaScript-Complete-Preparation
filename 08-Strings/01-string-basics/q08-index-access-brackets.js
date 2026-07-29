/* =============================================================
   08-Strings / 01-string-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you read a single character from a string using square bracket index access?

// ---- BEKKHA (Bangla) ----
// String-er index 0 theke shuru hoy, tai prothom character [0]-te thake.
// Bracket diye pele ja ashe seta-o ekta string, single character wala.
// JavaScript-e alada "char" type nei, tai typeof always string dey.
// Trap holo: prothom character-ke [1] mone kora, tate off-by-one bug hoy.

// ---- CODE ----
const fruitName = "mango";

console.log("fruitName ->", fruitName);
console.log("index 0 ->", fruitName[0]);
console.log("index 1 ->", fruitName[1]);
console.log("index 4 ->", fruitName[4]);
console.log("typeof fruitName[0] ->", typeof fruitName[0]);
console.log("ekta ekta kore ->");
for (let charIndex = 0; charIndex < fruitName.length; charIndex++) {
  console.log("  index", charIndex, "->", fruitName[charIndex]);
}

// ---- OUTPUT ----
// fruitName -> mango
// index 0 -> m
// index 1 -> a
// index 4 -> o
// typeof fruitName[0] -> string
// ekta ekta kore ->
//   index 0 -> m
//   index 1 -> a
//   index 2 -> n
//   index 3 -> g
//   index 4 -> o

// ---- UTTOR (short answer) ----
// someString[index] diye char pao, index 0 theke shuru, result-o string.
