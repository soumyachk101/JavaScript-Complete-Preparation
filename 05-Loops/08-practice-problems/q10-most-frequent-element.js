/* =============================================================
   05-Loops / 08-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// Find the most frequently occurring element in an array.

// ---- EXPLANATION ----
// Two steps: first build a frequency map, then loop over that map to find
// the largest count. Trap: object keys ALWAYS become strings, so for a
// number array the result comes back as "3" (a string) — convert it back
// with Number() if you need a number. Also, if there's a tie, the first
// one wins — it's good to keep that clear.

// ---- CODE ----
const voteList = ["red", "blue", "red", "green", "red", "blue"];

const countMap = {};
for (const currentVote of voteList) {
  countMap[currentVote] = (countMap[currentVote] || 0) + 1;
}

let winnerName = null;
let winnerCount = 0;
for (const currentKey of Object.keys(countMap)) {
  if (countMap[currentKey] > winnerCount) {
    winnerCount = countMap[currentKey];
    winnerName = currentKey;
  }
}

console.log("Count map:", countMap);
console.log("Most frequent:", winnerName, "-", winnerCount, "times");

const numberList = [3, 3, 7];
const numberCountMap = {};
for (const currentNumber of numberList) {
  numberCountMap[currentNumber] = (numberCountMap[currentNumber] || 0) + 1;
}
console.log("keys become strings:", Object.keys(numberCountMap));

// ---- OUTPUT ----
// Count map: { red: 3, blue: 2, green: 1 }
// Most frequent: red - 3 times
// keys become strings: [ '3', '7' ]

// ---- ANSWER ----
// Build the frequency map first, then find the max; remember object keys become strings.
