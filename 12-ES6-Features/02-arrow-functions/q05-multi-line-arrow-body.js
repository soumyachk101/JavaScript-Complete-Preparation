/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you write an arrow function whose body needs several statements?

// ---- EXPLANATION ----
// Use the block form: (params) => { ... } and put as many statements inside as
// you need, ending with an explicit return.
// A block body can hold local variables, if statements, loops and early returns
// exactly like a classic function body.
// The concise one-expression form is only a shortcut; nothing stops an arrow
// from being a full-sized function.
// The trap: people cram everything into one expression with nested ternaries to
// keep the concise form, and the code becomes unreadable.

// ---- CODE ----
const describeScore = (score) => {
  if (score < 0 || score > 100) {
    return "invalid score";
  }
  const grade = score >= 90 ? "A" : score >= 75 ? "B" : "C";
  const message = "score " + score + " -> grade " + grade;
  return message;
};

console.log(describeScore(95));
console.log(describeScore(80));
console.log(describeScore(40));
console.log(describeScore(120));

// ---- OUTPUT ----
// score 95 -> grade A
// score 80 -> grade B
// score 40 -> grade C
// invalid score

// ---- ANSWER ----
// Give the arrow a block body with braces and finish it with an explicit return;
// it can hold any statements a normal function can.
