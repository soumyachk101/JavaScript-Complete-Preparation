/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q06
   ============================================================= */

// ---- QUESTION ----
// What is a synchronous callback, and how does Array.prototype.forEach prove that the callback runs immediately, in order?

// ---- BEKKHA (Bangla) ----
// Synchronous callback mane callback ta shathe shathe, ek e tick e chole - kono wait nei.
// forEach protita element er jonno callback ke turonto call kore, tarpor next line e jay.
// Tai forEach er por er console.log sob element er por e ase - eta guaranteed.
// Common bug: forEach ke async mone kore await kora, ba forEach theke value return korar
// chesta kora - forEach sob somoy undefined return kore, value chaile map use koro.

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];

console.log("before forEach");
fruitList.forEach(function printFruit(fruitName) {
  console.log("processing fruit:", fruitName);
});
console.log("after forEach");

const forEachReturnValue = fruitList.forEach((fruitName) => fruitName.length);
console.log("forEach return value is always:", forEachReturnValue);

// synchronous means outer variables are already updated on the next line
let totalNameLength = 0;
fruitList.forEach((fruitName) => {
  totalNameLength += fruitName.length;
});
console.log("totalNameLength right after forEach:", totalNameLength);

// forEach cannot be stopped with break; return only skips one item
fruitList.forEach((fruitName) => {
  if (fruitName === "banana") {
    console.log("skipping banana with return");
    return;
  }
  console.log("kept fruit:", fruitName);
});

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// forEach er callback synchronous - shathe shathe, sequence mene chole.
// forEach sob somoy undefined return kore, value chaile map.
