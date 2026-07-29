/* =============================================================
   05-Loops / 08-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// Find the most frequently occurring element in an array.

// ---- BEKKHA (Bangla) ----
// Dui step: prothome frequency map banao, tarpor sei map-er upor ghure
// sob theke boro count khojo. Trap: object-er key ALWAYS string hoye jay,
// tai number array-te result "3" (string) ashe — number chaile Number()
// diye ferot ano. Ar tie hole prothom-tai jite, seta clear kore rakha
// bhalo.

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
console.log("Sob theke beshi:", winnerName, "-", winnerCount, "bar");

const numberList = [3, 3, 7];
const numberCountMap = {};
for (const currentNumber of numberList) {
  numberCountMap[currentNumber] = (numberCountMap[currentNumber] || 0) + 1;
}
console.log("Key gulo string:", Object.keys(numberCountMap));

// ---- OUTPUT ----
// Count map: { red: 3, blue: 2, green: 1 }
// Sob theke beshi: red - 3 bar
// Key gulo string: [ '3', '7' ]

// ---- UTTOR (short answer) ----
// Age frequency map, tarpor max khojo; object key string hoye jay mone rekho.
