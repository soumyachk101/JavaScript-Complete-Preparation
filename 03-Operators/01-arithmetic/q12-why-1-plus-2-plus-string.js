/* =============================================================
   03-Operators / 01-arithmetic / Q12
   ============================================================= */

// ---- QUESTION ----
// Why does 1 + 2 + "3" produce "33" but "1" + 2 + 3 produce "123"?

// ---- EXPLANATION ----
// + is left-associative, so it is evaluated one pair at a time from the left.
// In 1 + 2 + "3" the first pair is 1 + 2 = 3 (pure numbers), and only then does
// 3 + "3" hit a string and concatenate into "33".
// In "1" + 2 + 3 the very first pair already contains a string, so it becomes
// "12", and that string then swallows the 3 to give "123".
// The lesson: once a string enters the chain, everything to its right becomes
// concatenation.

// ---- CODE ----
console.log('1 + 2 + "3" :', 1 + 2 + "3");
console.log('"1" + 2 + 3 :', "1" + 2 + 3);

// Step by step for the first expression.
const firstPairResult = 1 + 2;
console.log("step 1: 1 + 2 =", firstPairResult, "| type:", typeof firstPairResult);
console.log('step 2: 3 + "3" =', firstPairResult + "3", "| type:", typeof (firstPairResult + "3"));

// Step by step for the second expression.
const stringPairResult = "1" + 2;
console.log('step 1: "1" + 2 =', stringPairResult, "| type:", typeof stringPairResult);
console.log('step 2: "12" + 3 =', stringPairResult + 3);

// Parentheses restore the intent.
console.log('1 + 2 + Number("3") :', 1 + 2 + Number("3"));
console.log('Number("1") + 2 + 3 :', Number("1") + 2 + 3);

// ---- OUTPUT ----
// 1 + 2 + "3" : 33
// "1" + 2 + 3 : 123
// step 1: 1 + 2 = 3 | type: number
// step 2: 3 + "3" = 33 | type: string
// step 1: "1" + 2 = 12 | type: string
// step 2: "12" + 3 = 123
// 1 + 2 + Number("3") : 6
// Number("1") + 2 + 3 : 6

// ---- ANSWER ----
// + evaluates left to right, so the position of the first string decides where
// arithmetic stops and concatenation begins.
