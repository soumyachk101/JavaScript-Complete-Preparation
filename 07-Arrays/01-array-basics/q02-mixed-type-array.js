/* =============================================================
   07-Arrays / 01-array-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// Build a single array that holds a string, a number, a boolean, null, undefined
// and an object, then print the typeof each element one by one.

// ---- BEKKHA (Bangla) ----
// JavaScript array ekdom strict noy - ek array-er bhitore je kono type rakhte paro.
// Java ba C-er moto "shudhu int array" emon niyom ekhane nei, karon array asole
// ekta object jar key gulo index number.
// Trap: typeof null return kore "object", eta JavaScript-er purano bug, mone rakhte hobe.
// Practical advice: real project-e ek array-e ek type rakha valo, na hole bug bare.

// ---- CODE ----
const mixedRecord = ["Rahim", 25, true, null, undefined, { city: "Dhaka" }];

console.log("mixedRecord length ->", mixedRecord.length);

for (let currentIndex = 0; currentIndex < mixedRecord.length; currentIndex++) {
  const currentItem = mixedRecord[currentIndex];
  console.log("index", currentIndex, "value ->", currentItem, "| typeof ->", typeof currentItem);
}

// ---- OUTPUT ----
// mixedRecord length -> 6
// index 0 value -> Rahim | typeof -> string
// index 1 value -> 25 | typeof -> number
// index 2 value -> true | typeof -> boolean
// index 3 value -> null | typeof -> object
// index 4 value -> undefined | typeof -> undefined
// index 5 value -> { city: 'Dhaka' } | typeof -> object

// ---- UTTOR (short answer) ----
// Ek array-e mixed type rakha jay karon array ekta object.
// typeof null holo "object" - eta bhasha-r purano bug.
