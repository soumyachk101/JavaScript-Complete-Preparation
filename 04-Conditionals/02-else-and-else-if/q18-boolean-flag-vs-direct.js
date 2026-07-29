/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q18
   ============================================================= */

// ---- QUESTION ----
// When you only need a true/false answer, why is `const isAdult = age >= 18`
// better than setting a boolean flag inside an `if / else`?

// ---- EXPLANATION ----
// Beginners often write: `if (age >= 18) { flag = true } else { flag = false }`.
// But `age >= 18` is already a boolean itself, so the entire if/else is redundant.
// Direct assignment: `const isAdult = age >= 18;` -- one line, no `let` needed either.
// Less code means fewer bugs: forgetting a branch of the flag causes a bug, this avoids that.
// Below we check whether both versions give the same result.

// ---- CODE ----
const userAge = 22;
console.log("userAge =", userAge);

let isAdultFlag = false;
if (userAge >= 18) {
  isAdultFlag = true;
} else {
  isAdultFlag = false;
}
console.log("Flag version -> isAdultFlag =", isAdultFlag);

const isAdultDirect = userAge >= 18;
console.log("Direct version -> isAdultDirect =", isAdultDirect);

console.log("Are both the same:", isAdultFlag === isAdultDirect);

const ageSamples = [10, 18, 65];
for (let index = 0; index < ageSamples.length; index++) {
  const age = ageSamples[index];
  console.log("age " + age + " -> isAdult:", age >= 18);
}

// Extra note: negation can also be written directly
const isMinor = !(userAge >= 18);
console.log("isMinor =", isMinor);

// ---- OUTPUT ----
// userAge = 22
// Flag version -> isAdultFlag = true
// Direct version -> isAdultDirect = true
// Are both the same: true
// age 10 -> isAdult: false
// age 18 -> isAdult: true
// age 65 -> isAdult: true
// isMinor = false

// ---- ANSWER ----
// A comparison already gives a boolean, so writing if/else for a flag is extra work.
// `const isAdult = userAge >= 18;` -- one line, fewer bugs, easier to read.
