/* =============================================================
   07-Arrays / 03-search-and-check / Q01
   ============================================================= */

// ---- QUESTION ----
// Use indexOf() to find the position of a fruit inside an array of fruit names.
// Also show what indexOf() returns when the fruit is not present in the array.

// ---- BEKKHA (Bangla) ----
// indexOf() array-er bhitore khoje ar prothom match-er index return kore.
// Jodi kono match na pay, tahole -1 return kore, undefined noy.
// Trap: -1 keo index bhebe bhul kora jay na, karon -1 mane "pai ni".
// Aro boro trap: if (indexOf(...)) likhle 0 index falsy hoye jay, tai
// sob somoy explicit vabe !== -1 diye compare korte hobe.

// ---- CODE ----
const fruitNames = ["apple", "banana", "cherry", "mango"];

console.log("Step 1 - fruit list:", fruitNames);
console.log("Step 2 - index of cherry:", fruitNames.indexOf("cherry"));
console.log("Step 3 - index of apple:", fruitNames.indexOf("apple"));
console.log("Step 4 - index of grape (missing):", fruitNames.indexOf("grape"));

const grapePosition = fruitNames.indexOf("grape");
console.log("Step 5 - is grape present?", grapePosition !== -1);

const applePosition = fruitNames.indexOf("apple");
console.log("Step 6 - wrong check if(applePosition):", Boolean(applePosition));
console.log("Step 7 - right check applePosition !== -1:", applePosition !== -1);

// ---- OUTPUT ----
// Step 1 - fruit list: [ 'apple', 'banana', 'cherry', 'mango' ]
// Step 2 - index of cherry: 2
// Step 3 - index of apple: 0
// Step 4 - index of grape (missing): -1
// Step 5 - is grape present? false
// Step 6 - wrong check if(applePosition): false
// Step 7 - right check applePosition !== -1: true

// ---- UTTOR (short answer) ----
// indexOf() prothom match-er index dey, na pele -1 dey.
// Presence check korte holo sob somoy `!== -1` likhte hobe, khali if() noy.
