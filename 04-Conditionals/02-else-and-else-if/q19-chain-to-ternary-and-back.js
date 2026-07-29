/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you rewrite an `if / else if / else` chain as a nested ternary, and
// when should you go back to the `if` chain instead?

// ---- BEKKHA (Bangla) ----
// Ternary form: condition ? valueIfTrue : valueIfFalse.
// Chain-ke ternary banate hoy else-er jaygay arekta ternary bosiye.
// Duita branch obdi ternary sundor. Tin-char branch hole porte kosto hoy.
// Ternary ekta EXPRESSION -- value dey, tai direct const-e assign kora jay.
// if/else ekta STATEMENT -- value dey na, tai age let declare korte hoy.

// ---- CODE ----
const examScore = 74;
console.log("examScore =", examScore);

let gradeFromChain;
if (examScore >= 90) {
  gradeFromChain = "A";
} else if (examScore >= 80) {
  gradeFromChain = "B";
} else if (examScore >= 70) {
  gradeFromChain = "C";
} else {
  gradeFromChain = "F";
}
console.log("if chain -> grade:", gradeFromChain);

const gradeFromTernary =
  examScore >= 90 ? "A" :
  examScore >= 80 ? "B" :
  examScore >= 70 ? "C" :
  "F";
console.log("ternary -> grade:", gradeFromTernary);

console.log("Duita same kina:", gradeFromChain === gradeFromTernary);

const isPass = examScore >= 50 ? "pass" : "fail";
console.log("Ekta simple ternary (2 branch) ->", isPass);

// ---- OUTPUT ----
// examScore = 74
// if chain -> grade: C
// ternary -> grade: C
// Duita same kina: true
// Ekta simple ternary (2 branch) -> pass

// ---- UTTOR (short answer) ----
// Chain-ke ternary banate hoy else-er jaygay arekta ternary chain kore.
// Duita branch obdi ternary bhalo, tar beshi hole if chain-e fire jaowa uchit.
