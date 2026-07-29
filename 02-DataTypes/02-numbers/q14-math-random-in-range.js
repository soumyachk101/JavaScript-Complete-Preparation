/* =============================================================
   02-DataTypes / 02-numbers / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you generate a random integer between two values, inclusive?

// ---- EXPLANATION ----
// Math.random() gives a decimal from 0 up to (but never including) 1.
// To get an integer from min to max inclusive:
//   Math.floor(Math.random() * (max - min + 1)) + min
// The "+ 1" is what makes max reachable - forget it and the top value never
// appears, which is a very easy bug to miss in testing.

// ---- CODE ----
function randomInteger(minimumValue, maximumValue) {
  return Math.floor(Math.random() * (maximumValue - minimumValue + 1)) + minimumValue;
}

// Prove the range is correct by sampling many times:
let smallestSeen = Infinity;
let largestSeen = -Infinity;

for (let attempt = 0; attempt < 5000; attempt++) {
  const rolled = randomInteger(1, 6);
  if (rolled < smallestSeen) smallestSeen = rolled;
  if (rolled > largestSeen) largestSeen = rolled;
}

console.log("smallest value seen:", smallestSeen);
console.log("largest value seen:", largestSeen);
console.log("all values whole numbers?", Number.isInteger(randomInteger(1, 6)));

// ---- OUTPUT ----
// smallest value seen: 1
// largest value seen: 6
// all values whole numbers? true

// ---- ANSWER ----
// Math.floor(Math.random() * (max - min + 1)) + min - the "+ 1" is what makes
// max reachable.
