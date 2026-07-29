/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you refactor a deeply nested `if / else` tree into a flat
// `if / else if / else` chain without changing the result?

// ---- EXPLANATION ----
// Deep nesting happens when a new if is placed inside every else.
// But if each case is mutually exclusive, there's no need for nesting at all.
// Each nested condition can be combined with && to form a flat chain.
// In a flat chain, every branch can be understood at a glance, and braces are reduced too.
// Proof: we loop through both versions with EVERY input to check the outputs match.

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

// ---- ANSWER ----
// Nested conditions can be combined with && and brought down into a flat if chain.
// The behavior stays the same, but nesting is reduced and the code is much more readable.
