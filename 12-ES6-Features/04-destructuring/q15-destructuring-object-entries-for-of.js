/* =============================================================
   12-ES6-Features / 04-destructuring / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you get both the key and the value while looping over an object with
// for-of?

// ---- EXPLANATION ----
// Object.entries(obj) turns an object into an array of [key, value] pairs, and
// for-of hands each pair to the loop variable in turn.
// Destructuring that pair right in the loop header - for (const [key, value]
// of ...) - names both halves in one place instead of indexing pair[0] and
// pair[1] inside the loop body.
// This exists because a plain for-in loop only gives you the key, forcing an
// extra obj[key] lookup for the value on every iteration.
// The trap is forgetting that entries are always strings for the key, even if
// the original object used numeric-looking property names.

// ---- CODE ----
const stockByFruit = { apple: 40, banana: 15, mango: 60 };

// old way - for-in plus manual lookup
console.log("old way:");
for (const fruitName in stockByFruit) {
  const fruitCount = stockByFruit[fruitName];
  console.log(" ", fruitName, "->", fruitCount);
}

// new way - destructuring each [key, value] pair from Object.entries
console.log("new way:");
for (const [fruitName, fruitCount] of Object.entries(stockByFruit)) {
  console.log(" ", fruitName, "->", fruitCount);
}

// the pattern works just as well when building a derived structure
const totalStock = Object.entries(stockByFruit).reduce(
  (runningTotal, [, fruitCount]) => runningTotal + fruitCount,
  0
);
console.log("total stock:", totalStock);

// keys from Object.entries are always strings, even for numeric-looking ones
const scoresByPlayerId = { 1: 88, 2: 95 };
for (const [playerId, score] of Object.entries(scoresByPlayerId)) {
  console.log("player id type:", typeof playerId, playerId, "score:", score);
}

// ---- OUTPUT ----
// old way:
//   apple -> 40
//   banana -> 15
//   mango -> 60
// new way:
//   apple -> 40
//   banana -> 15
//   mango -> 60
// total stock: 115
// player id type: string 1 score: 88
// player id type: string 2 score: 95

// ---- ANSWER ----
// Combine for (const [key, value] of Object.entries(obj)) to get both the key
// and the value in one binding step per iteration; keys always come back as
// strings.
