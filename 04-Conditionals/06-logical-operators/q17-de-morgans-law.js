/* =============================================================
   04-Conditionals / 06-logical-operators / Q17
   ============================================================= */

// ---- QUESTION ----
// What is De Morgan's law for logical operators, and can you prove that
// `!(a && b)` equals `!a || !b` for every combination of values?

// ---- EXPLANATION ----
// De Morgan's law says: pushing NOT inside swaps && and ||.
// !(A && B) === !A || !B
// !(A || B) === !A && !B
// Proof: check both sides against all four combinations, they match every time.
// Useful when you want to rewrite a negative condition in a positive form.

// ---- CODE ----
const booleanValues = [true, false];

for (const isOnline of booleanValues) {
  for (const hasPermission of booleanValues) {
    const leftSide = !(isOnline && hasPermission);
    const rightSide = !isOnline || !hasPermission;
    console.log("isOnline =", isOnline, "| hasPermission =", hasPermission, "| !(a && b) =", leftSide, "| !a || !b =", rightSide, "| same =", leftSide === rightSide);
  }
}

console.log("---- second rule ----");
for (const isOnline of booleanValues) {
  for (const hasPermission of booleanValues) {
    const leftSide = !(isOnline || hasPermission);
    const rightSide = !isOnline && !hasPermission;
    console.log("isOnline =", isOnline, "| hasPermission =", hasPermission, "| !(a || b) =", leftSide, "| !a && !b =", rightSide, "| same =", leftSide === rightSide);
  }
}

// ---- OUTPUT ----
// isOnline = true | hasPermission = true | !(a && b) = false | !a || !b = false | same = true
// isOnline = true | hasPermission = false | !(a && b) = true | !a || !b = true | same = true
// isOnline = false | hasPermission = true | !(a && b) = true | !a || !b = true | same = true
// isOnline = false | hasPermission = false | !(a && b) = true | !a || !b = true | same = true
// ---- second rule ----
// isOnline = true | hasPermission = true | !(a || b) = false | !a && !b = false | same = true
// isOnline = true | hasPermission = false | !(a || b) = false | !a && !b = false | same = true
// isOnline = false | hasPermission = true | !(a || b) = false | !a && !b = false | same = true
// isOnline = false | hasPermission = false | !(a || b) = true | !a && !b = true | same = true

// ---- ANSWER ----
// !(a && b) === !a || !b and !(a || b) === !a && !b.
// Pushing NOT inside flips the operator.
