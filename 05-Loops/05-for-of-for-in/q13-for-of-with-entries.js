/* =============================================================
   05-Loops / 05-for-of-for-in / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you get both the index and the value in a single for...of loop?

// ---- EXPLANATION ----
// Every array has an entries() method that produces [index, value] pairs.
// Feeding it to for...of and destructuring the pair gives both at once, with
// no manual counter to increment and no chance of forgetting to increment it.
// This also works on strings through Array.from, and on Map and Set objects.
// Real-world use: numbered lists, error messages that name the bad row.

// ---- CODE ----
const finalists = ["Meera", "Arjun", "Rhea"];

for (const [position, finalistName] of finalists.entries()) {
  console.log("rank", position + 1, "is", finalistName);
}

for (const [charIndex, character] of Array.from("code").entries()) {
  console.log("index", charIndex, "holds", character);
}

// ---- OUTPUT ----
// rank 1 is Meera
// rank 2 is Arjun
// rank 3 is Rhea
// index 0 holds c
// index 1 holds o
// index 2 holds d
// index 3 holds e

// ---- ANSWER ----
// Call array.entries() and destructure: for (const [index, value] of
// array.entries()) gives the position and the item together.
