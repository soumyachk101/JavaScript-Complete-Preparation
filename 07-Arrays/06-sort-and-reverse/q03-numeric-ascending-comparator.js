/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you sort an array of numbers in ascending (small to large) order
// using a comparator function?

// ---- BEKKHA (Bangla) ----
// Ascending-er jonno comparator likho: (firstNumber - secondNumber).
// firstNumber chhoto hole result negative -> firstNumber age boshe.
// firstNumber boro hole result positive -> firstNumber pore boshe.
// Subtraction trick ta kaj kore karon sort() sudhu sign-ta dekhe, value noy.
// Mone rakho: negative floating point value-o cholbe, sudhu sign matter kore.

// ---- CODE ----
const examScores = [72, 5, 100, 5.5, -12, 40];

console.log("Step 1 - original examScores ->", examScores);

const ascendingScores = [...examScores].sort(function (firstScore, secondScore) {
  return firstScore - secondScore;
});
console.log("Step 2 - ascending ->", ascendingScores);

const arrowAscending = [...examScores].sort((firstScore, secondScore) => firstScore - secondScore);
console.log("Step 3 - same thing with arrow function ->", arrowAscending);

console.log("Step 4 - smallest ->", ascendingScores[0]);
console.log("Step 5 - largest ->", ascendingScores[ascendingScores.length - 1]);

// ---- OUTPUT ----
// (auto)

// ---- UTTOR (short answer) ----
// Ascending sort = list.sort((firstNumber, secondNumber) => firstNumber - secondNumber).
// sort() sudhu return value-r sign dekhe, tai subtraction-i jothesto.
