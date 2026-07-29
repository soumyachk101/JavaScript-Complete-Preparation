/* =============================================================
   05-Loops / 01-for-loop / Q18
   ============================================================= */

// ---- QUESTION ----
// Can a for loop have more than one counter variable?

// ---- EXPLANATION ----
// Yes — the init can declare several variables separated by commas, and the
// update can perform several actions separated by commas too.
// Real-world use: converging from both ends at once (palindrome check, array reverse).

// ---- CODE ----
const characterList = ["a", "b", "c", "d", "e"];

for (let leftIndex = 0, rightIndex = characterList.length - 1;
     leftIndex < rightIndex;
     leftIndex++, rightIndex--) {
  console.log("pair:", characterList[leftIndex], "<->", characterList[rightIndex]);
}

// ---- OUTPUT ----
// pair: a <-> e
// pair: b <-> d

// ---- ANSWER ----
// Yes, multiple variables can be given in the init and update using commas.
