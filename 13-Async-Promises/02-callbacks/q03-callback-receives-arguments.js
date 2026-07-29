/* =============================================================
   13-Async-Promises / 02-callbacks / Q03
   ============================================================= */

// ---- QUESTION ----
// Who decides which arguments a callback receives, and what happens if the
// callback declares fewer or more parameters than are passed?

// ---- EXPLANATION ----
// The CALLER of the callback decides the arguments, not the person who wrote
// the callback. Extra declared parameters are simply undefined, and extra
// passed arguments are silently ignored.
// This is why `["1","2","3"].map(parseInt)` misbehaves: map passes the index
// as a second argument and parseInt reads it as a radix.
// The trap: always check the callback signature the API promises.

// ---- CODE ----
function applyToEachItem(itemList, itemCallback) {
  for (let position = 0; position < itemList.length; position++) {
    itemCallback(itemList[position], position, itemList);
  }
}

const fruitNames = ["apple", "banana", "cherry"];

console.log("--- callback that takes only the value ---");
applyToEachItem(fruitNames, function showValueOnly(fruitName) {
  console.log("value:", fruitName);
});

console.log("--- callback that takes value and index ---");
applyToEachItem(fruitNames, function showValueAndIndex(fruitName, position) {
  console.log("index", position, "->", fruitName);
});

console.log("--- callback declaring an argument nobody passes ---");
applyToEachItem(["solo"], function showFourth(value, position, wholeList, missingArgument) {
  console.log("value:", value, "| list length:", wholeList.length, "| fourth:", missingArgument);
});

console.log("--- the classic parseInt trap ---");
console.log("map(parseInt)      ->", ["1", "2", "3"].map(parseInt));
console.log("map(Number)        ->", ["1", "2", "3"].map(Number));

// ---- OUTPUT ----
// --- callback that takes only the value ---
// value: apple
// value: banana
// value: cherry
// --- callback that takes value and index ---
// index 0 -> apple
// index 1 -> banana
// index 2 -> cherry
// --- callback declaring an argument nobody passes ---
// value: solo | list length: 1 | fourth: undefined
// --- the classic parseInt trap ---
// map(parseInt)      -> [ 1, NaN, NaN ]
// map(Number)        -> [ 1, 2, 3 ]

// ---- ANSWER ----
// The calling API decides the arguments; unused ones are ignored and missing
// ones are undefined, which is exactly what breaks map(parseInt).
