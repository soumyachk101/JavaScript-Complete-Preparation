/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q03
   ============================================================= */

// ---- QUESTION ----
// Why does a plain <script> tag placed in the <head> often fail to find page
// elements, while the same script at the end of <body> works?

// ---- BEKKHA (Bangla) ----
// Browser HTML ke upor theke niche pore. Head-e thaka plain script tokhoni
// chole jokhon body-r element gulo EKHONO toiri hoy ni -- tai element khujle
// null pawa jay. Body-r sesh-e rakhle sob element already ready thake.
// Ekhane amra Node-e sei order-ta simulate korchi (browser nei), jate
// bojha jay somossha-ta timing-er, code-er noy.

// ---- CODE ----
const pageElementsLoaded = [];

function runScriptAt(placementName) {
  const foundElement = pageElementsLoaded.includes("heading")
    ? "heading element"
    : null;
  console.log(placementName + " -> found:", foundElement);
}

runScriptAt("script in <head>");
pageElementsLoaded.push("heading");
console.log("browser finished parsing <body>");
runScriptAt("script at end of <body>");

// ---- OUTPUT ----
// script in <head> -> found: null
// browser finished parsing <body>
// script at end of <body> -> found: heading element

// ---- UTTOR (short answer) ----
// Head-e thaka script element toiri howar AGE chole, tai null pay; body-r
// sesh-e rakhle element ready thake.
