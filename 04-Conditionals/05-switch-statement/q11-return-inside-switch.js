/* =============================================================
   04-Conditionals / 05-switch-statement / Q11
   ============================================================= */

// ---- QUESTION ----
// If a switch lives inside a function, can you use `return` in each case instead
// of `break`?

// ---- BEKKHA (Bangla) ----
// Ha, return dile function-i sesh hoye jay, tai switch-o songe songe sesh.
// Mane return use korle alada kore break lekhar dorkar nei.
// Ei style-e code choto hoy ar bhule break bad dewar bug-o kome jay.
// Mone rekho: return sudhu function-er bhitor kaj kore, top level-e noy.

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
console.log("proti case-e return, tai ekta break-o lagbe na");

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Function-er bhitor return dile switch-o sathe sathe sesh hoy, break lage na.
// Ei style-e fallthrough bug-er chance kome.
