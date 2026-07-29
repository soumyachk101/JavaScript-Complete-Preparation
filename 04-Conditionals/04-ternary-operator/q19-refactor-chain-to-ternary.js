/* =============================================================
   04-Conditionals / 04-ternary-operator / Q19
   ============================================================= */

// ---- QUESTION ----
// Take a long if / else if chain that assigns a shipping zone label and rewrite
// it as a chained ternary. Which version is easier to read?

// ---- BEKKHA (Bangla) ----
// Dutoi ek-i kaj kore, output milbe.
// Ternary version choto, kintu branch-er bhitore ekta kore value thakleI valo.
// Branch-e ekadhik kaj thakle if / else if-i porishkar.
// Judge korar niyom: line boro hole ba nesting barle if / else e phire jao.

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

// ---- UTTOR (short answer) ----
// Dutoi same result dey. Branch-e ek-ta value hole ternary chain porishkar,
// branch-e kaj barle if / else if better.
