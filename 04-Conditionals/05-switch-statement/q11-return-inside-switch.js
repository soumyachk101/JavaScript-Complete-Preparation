/* =============================================================
   04-Conditionals / 05-switch-statement / Q11
   ============================================================= */

// ---- QUESTION ----
// If a switch lives inside a function, can you use `return` in each case instead
// of `break`?

// ---- EXPLANATION ----
// Yes, using return ends the function right away, so the switch ends immediately too.
// This means using return means you don't need to write break separately.
// This style keeps the code shorter and reduces the bug of forgetting a break.
// Remember: return only works inside a function, not at the top level.

// ---- CODE ----
function getCountryCode(countryName) {
  switch (countryName) {
    case "bangladesh":
      return "+880";
    case "india":
      return "+91";
    case "nepal":
      return "+977";
    default:
      return "unknown";
  }
}

const countryList = ["bangladesh", "india", "nepal", "japan"];
for (const countryName of countryList) {
  console.log(countryName, "-> code", getCountryCode(countryName));
}
console.log("return in every case means not a single break is needed");

// ---- OUTPUT ----
// bangladesh -> code +880
// india -> code +91
// nepal -> code +977
// japan -> code unknown
// return in every case means not a single break is needed

// ---- ANSWER ----
// Using return inside a function ends the switch right away too, no break is needed.
// This style reduces the chance of a fallthrough bug.
