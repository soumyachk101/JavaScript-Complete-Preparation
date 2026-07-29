/* =============================================================
   08-Strings / 05-split-join-templates / Q03
   ============================================================= */

// ---- QUESTION ----
// What does split() return when it is called with no argument at all?

// ---- BEKKHA (Bangla) ----
// Argument chhara split() kono separator pay na, tai kono cut-o hoy na.
// Puro string ekta single element hisebe array-r bhitore dhuke jay.
// Onek student bhabe eta character-e bhenge debe - eta bhul dharona,
// character chaile split("") lage (porer file-e).

// ---- CODE ----
const cityName = "Kolkata";
const noArgResult = cityName.split();

console.log("mul string      :", cityName);
console.log("split() result  :", JSON.stringify(noArgResult));
console.log("array length    :", noArgResult.length);
console.log("element 0 same? :", noArgResult[0] === cityName);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// split() argument chhara puro string-ke ek-element array kore dey: ["Kolkata"].
