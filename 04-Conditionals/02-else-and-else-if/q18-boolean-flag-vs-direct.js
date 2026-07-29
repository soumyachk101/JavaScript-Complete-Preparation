/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q18
   ============================================================= */

// ---- QUESTION ----
// When you only need a true/false answer, why is `const isAdult = age >= 18`
// better than setting a boolean flag inside an `if / else`?

// ---- BEKKHA (Bangla) ----
// Beginner-ra prai likhe: if (age >= 18) { flag = true } else { flag = false }.
// Kintu `age >= 18` nijei already ekta boolean, tai if/else purota extra.
// Direct assignment: const isAdult = age >= 18; -- ek line, let-o lagbe na.
// Kom code mane kom bug: flag-er ekta branch bhule gele bug hoy, ekhane hoy na.
// Niche duita version-er result mile ki na seta cheak kore dekhachhi.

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

console.log("Duita same kina:", isAdultFlag === isAdultDirect);

const ageSamples = [10, 18, 65];
for (let index = 0; index < ageSamples.length; index++) {
  const age = ageSamples[index];
  console.log("age " + age + " -> isAdult:", age >= 18);
}

// Extra note: negation-o direct bhabe lekha jay
const isMinor = !(userAge >= 18);
console.log("isMinor =", isMinor);

// ---- OUTPUT ----
// userAge = 22
// Flag version -> isAdultFlag = true
// Direct version -> isAdultDirect = true
// Duita same kina: true
// age 10 -> isAdult: false
// age 18 -> isAdult: true
// age 65 -> isAdult: true
// isMinor = false

// ---- UTTOR (short answer) ----
// Comparison nijei boolean dey, tai flag-er jonno if/else lekha purai extra kaj.
// `const isAdult = userAge >= 18;` -- ek line, kom bug, porte sohoj.
