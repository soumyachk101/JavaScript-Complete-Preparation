/* =============================================================
   07-Arrays / 01-array-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// Get the last element of an array using the classic length - 1 index, and show
// what happens when you apply the same formula to an empty array.

// ---- BEKKHA (Bangla) ----
// Index 0 theke shuru hoy bole shesh element-er index shob somoy length - 1.
// Ei formula purano code-e shob jaygay dekhbe, tai bujhe rakha joruri.
// Trap: empty array-e length 0, tai length - 1 hoy -1, ar array[-1] undefined dey -
// crash hoy na kintu chupchap bhul value ashe.
// Tai last element chaile hoy length check koro, na hoy at(-1) use koro.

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

// ---- UTTOR (short answer) ----
// Shesh element = array[length - 1].
// Empty array-e eta -1 index hoy ar undefined dey, error noy.
