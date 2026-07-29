/* =============================================================
   08-Strings / 05-split-join-templates / Q22
   ============================================================= */

// ---- QUESTION ----
// Why is a template literal easier to read than the same string built with + concatenation?

// ---- BEKKHA (Bangla) ----
// + diye banale quote ar space manually manage korte hoy, ekta space
// bhule gele output jode giye bug hoy - chokhe dhora pore na.
// Template literal-e text ja dekhchen tai output, space thik jaygay thake.
// Aro boro faida: + er sathe number thakle chupchap string joining hoye jay.

// ---- CODE ----
const cityName = "Kolkata";
const dayCount = 3;

const concatVersion = "Trip to " + cityName + " for " + dayCount + " days";
const buggyConcat = "Trip to " + cityName + "for " + dayCount + " days";
const templateVersion = `Trip to ${cityName} for ${dayCount} days`;

console.log("concat version  :", concatVersion);
console.log("space bhola bug :", buggyConcat);
console.log("template version:", templateVersion);
console.log("dutoi same?     :", concatVersion === templateVersion);
console.log("number + trap   :", "total " + 2 + 3, "vs", `total ${2 + 3}`);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Template literal-e space ar quote gulo chokhe dekha jay, tai + er cheye porar suvidha beshi ar bug kom.
