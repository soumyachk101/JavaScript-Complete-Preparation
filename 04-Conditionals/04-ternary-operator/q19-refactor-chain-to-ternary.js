/* =============================================================
   04-Conditionals / 04-ternary-operator / Q19
   ============================================================= */

// ---- QUESTION ----
// Take a long if / else if chain that assigns a shipping zone label and rewrite
// it as a chained ternary. Which version is easier to read?

// ---- EXPLANATION ----
// Both do the same job, the outputs match.
// The ternary version is shorter, and it's good as long as each branch has just one value.
// If a branch needs to do multiple things, if/else if is clearer.
// Rule of thumb: if a line gets long or nesting increases, go back to if/else.

// ---- CODE ----
function zoneByIfElse(distanceKm) {
  if (distanceKm <= 5) {
    return "local";
  } else if (distanceKm <= 50) {
    return "city";
  } else if (distanceKm <= 500) {
    return "state";
  } else {
    return "national";
  }
}

function zoneByTernary(distanceKm) {
  return distanceKm <= 5 ? "local"
       : distanceKm <= 50 ? "city"
       : distanceKm <= 500 ? "state"
       : "national";
}

const distanceList = [3, 20, 300, 900];
for (const distanceKm of distanceList) {
  const fromIfElse = zoneByIfElse(distanceKm);
  const fromTernary = zoneByTernary(distanceKm);
  console.log("distanceKm =", distanceKm, "| if/else =", fromIfElse, "| ternary =", fromTernary, "| same =", fromIfElse === fromTernary);
}

// ---- OUTPUT ----
// distanceKm = 3 | if/else = local | ternary = local | same = true
// distanceKm = 20 | if/else = city | ternary = city | same = true
// distanceKm = 300 | if/else = state | ternary = state | same = true
// distanceKm = 900 | if/else = national | ternary = national | same = true

// ---- ANSWER ----
// Both give the same result. A ternary chain is clean when each branch is a single value,
// if/else if is better when a branch needs to do more work.
