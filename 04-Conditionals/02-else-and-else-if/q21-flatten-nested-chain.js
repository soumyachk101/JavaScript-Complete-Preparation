/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you refactor a deeply nested `if / else` tree into a flat
// `if / else if / else` chain without changing the result?

// ---- BEKKHA (Bangla) ----
// Deep nesting hoy jokhon prottek else-er bhitore abar notun if bosano hoy.
// Kintu prottek case jodi mutually exclusive hoy, tahole nesting-er dorkar-i nei.
// Prottek nested condition-ke ekta && diye jora sorto banie flat chain kora jay.
// Flat chain-e ekhon prottek branch ek najore bojha jay, brace-o kome jay.
// Proman: duita version-e SOB input-er jonno output ek ki na loop kore mililam.

// ---- CODE ----
function ticketPriceNested(passengerAge, isStudent) {
  if (passengerAge < 5) {
    return 0;
  } else {
    if (passengerAge < 18) {
      if (isStudent) {
        return 50;
      } else {
        return 80;
      }
    } else {
      if (passengerAge >= 60) {
        return 60;
      } else {
        return 120;
      }
    }
  }
}

function ticketPriceFlat(passengerAge, isStudent) {
  if (passengerAge < 5) return 0;
  if (passengerAge < 18 && isStudent) return 50;
  if (passengerAge < 18) return 80;
  if (passengerAge >= 60) return 60;
  return 120;
}

const cases = [
  { passengerAge: 3, isStudent: false },
  { passengerAge: 12, isStudent: true },
  { passengerAge: 12, isStudent: false },
  { passengerAge: 30, isStudent: true },
  { passengerAge: 70, isStudent: false }
];

for (let index = 0; index < cases.length; index++) {
  const passengerAge = cases[index].passengerAge;
  const isStudent = cases[index].isStudent;
  const nestedPrice = ticketPriceNested(passengerAge, isStudent);
  const flatPrice = ticketPriceFlat(passengerAge, isStudent);
  console.log("age " + passengerAge + ", student " + isStudent + " -> nested: " + nestedPrice + " | flat: " + flatPrice + " | match: " + (nestedPrice === flatPrice));
}

// ---- OUTPUT ----
// age 3, student false -> nested: 0 | flat: 0 | match: true
// age 12, student true -> nested: 50 | flat: 50 | match: true
// age 12, student false -> nested: 80 | flat: 80 | match: true
// age 30, student true -> nested: 120 | flat: 120 | match: true
// age 70, student false -> nested: 60 | flat: 60 | match: true

// ---- UTTOR (short answer) ----
// Nested condition gulo && diye jora diye flat if chain-e namie ana jay.
// Behaviour ek thake, kintu nesting kome ar code onek beshi porar joggo hoy.
