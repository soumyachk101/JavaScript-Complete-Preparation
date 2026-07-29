/* =============================================================
   04-Conditionals / 01-if-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// How do the comparison operators >, <, >= and <= behave inside an `if`
// condition, and what boolean value does each one produce?

// ---- BEKKHA (Bangla) ----
// Comparison operator duito value milie ekta boolean return kore.
// > mane boro, < mane choto, >= mane boro ba soman, <= mane choto ba soman.
// Beginner trap: > ar >= gulie fela. 75 > 75 false, kintu 75 >= 75 true.
// Condition-er value ta age console.log kore dekhe nile bug khoja shoja hoy.

// ---- CODE ----
const studentMarks = 75;
const passMarks = 33;

console.log("studentMarks =", studentMarks);
console.log("studentMarks > passMarks ->", studentMarks > passMarks);
console.log("studentMarks < passMarks ->", studentMarks < passMarks);
console.log("studentMarks > 75 ->", studentMarks > 75);
console.log("studentMarks >= 75 ->", studentMarks >= 75);
console.log("studentMarks <= 74 ->", studentMarks <= 74);

if (studentMarks > passMarks) {
  console.log("Pass koreche");
}

if (studentMarks >= 75) {
  console.log("Distinction range-e ache");
}

if (studentMarks <= 74) {
  console.log("Ei line chhapbe na");
}

// ---- OUTPUT ----
// studentMarks = 75
// studentMarks > passMarks -> true
// studentMarks < passMarks -> false
// studentMarks > 75 -> false
// studentMarks >= 75 -> true
// studentMarks <= 74 -> false
// Pass koreche
// Distinction range-e ache

// ---- UTTOR (short answer) ----
// Comparison operator boolean dey, seta i if-er condition hoy.
// >= ar > alada: soman value-te >= true, kintu > false.
