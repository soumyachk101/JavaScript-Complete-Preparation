/* =============================================================
   07-Arrays / 01-array-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// Build a single array that holds a string, a number, a boolean, null, undefined
// and an object, then print the typeof each element one by one.

// ---- EXPLANATION ----
// JavaScript arrays are not strictly typed - you can store any type inside one array.
// There's no rule like "int array only" as in Java or C, because an array is
// actually an object whose keys are index numbers.
// Trap: typeof null returns "object" - this is an old JavaScript bug worth remembering.
// Practical advice: in real projects it's better to keep one type per array, otherwise bugs increase.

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

// ---- ANSWER ----
// You can store mixed types in one array because an array is an object.
// typeof null is "object" - that's an old bug in the language.
