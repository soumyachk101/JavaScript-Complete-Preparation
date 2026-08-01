/* =============================================================
   14-Error-Handling / 07-defensive-code / Q09
   ============================================================= */

// ---- QUESTION ----
// Why use Array.isArray before looping over a value instead of trusting
// `typeof` or just running the loop?

// ---- EXPLANATION ----
// `typeof someArray` is "object", the same answer you get for plain objects and
// for null, so it cannot tell you whether looping is safe.
// Array.isArray answers that question directly and is the only honest check.
// The nastiest trap is that a string is iterable: `for...of "42"` quietly walks
// character by character and produces a wrong result without ever throwing.

// ---- CODE ----
function sumScores(rawScores) {
  if (!Array.isArray(rawScores)) {
    console.log("  guard rejected input of type:", typeof rawScores);
    return 0;
  }
  return rawScores.reduce((runningTotal, score) => runningTotal + score, 0);
}

const rawScoreInputs = [[10, 20, 30], "42", { 0: 10, length: 1 }, null];
for (const rawScores of rawScoreInputs) {
  console.log("input", JSON.stringify(rawScores), "-> sum", sumScores(rawScores));
}

console.log("typeof [] is       :", typeof []);
console.log("Array.isArray([])  :", Array.isArray([]));
console.log("Array.isArray('42'):", Array.isArray("42"));

const charactersSeen = [];
for (const character of "42") charactersSeen.push(character);
console.log("unguarded for...of over '42' saw:", charactersSeen.join(" then "));

// ---- OUTPUT ----
// input [10,20,30] -> sum 60
//   guard rejected input of type: string
// input "42" -> sum 0
//   guard rejected input of type: object
// input {"0":10,"length":1} -> sum 0
//   guard rejected input of type: object
// input null -> sum 0
// typeof [] is       : object
// Array.isArray([])  : true
// Array.isArray('42'): false
// unguarded for...of over '42' saw: 4 then 2

// ---- ANSWER ----
// Array.isArray is the only reliable array check, and it stops iterable
// non-arrays such as strings from silently producing a wrong answer.
