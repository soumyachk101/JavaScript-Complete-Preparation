/* =============================================================
   07-Arrays / 01-array-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// Get the last element of an array using the classic length - 1 index, and show
// what happens when you apply the same formula to an empty array.

// ---- EXPLANATION ----
// Since indexes start at 0, the index of the last element is always length - 1.
// You'll see this formula everywhere in older code, so it's important to understand it.
// Trap: an empty array has length 0, so length - 1 becomes -1, and array[-1] returns undefined -
// it doesn't crash, but it silently gives a wrong value.
// So if you want the last element, either check the length first or use at(-1).

// ---- CODE ----
const studentNames = ["Karim", "Nusrat", "Rafi"];
const lastIndex = studentNames.length - 1;

console.log("lastIndex ->", lastIndex);
console.log("last student ->", studentNames[lastIndex]);

const emptyClassList = [];
console.log("empty lastIndex ->", emptyClassList.length - 1);
console.log("empty last value ->", emptyClassList[emptyClassList.length - 1]);

// ---- OUTPUT ----
// lastIndex -> 2
// last student -> Rafi
// empty lastIndex -> -1
// empty last value -> undefined

// ---- ANSWER ----
// The last element = array[length - 1].
// For an empty array this becomes index -1 and returns undefined, not an error.
