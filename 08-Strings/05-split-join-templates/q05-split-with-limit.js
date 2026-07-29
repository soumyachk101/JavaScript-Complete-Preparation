/* =============================================================
   08-Strings / 05-split-join-templates / Q05
   ============================================================= */

// ---- QUESTION ----
// What does the second argument of split(separator, limit) actually do?

// ---- BEKKHA (Bangla) ----
// limit shudhu bole koyta element rakhbo - baki ongsho fele dey,
// last element-e jora lagiye rakhe na. Eta slice-er moto kaj kore.
// Trap: "baki tuku last item-e dhuke jabe" bhabben na, ota hariye jay.
// Baki ta lagle limit na diye split kore slice + join korte hoy.

// ---- CODE ----
const dateText = "2026-07-29-extra-part";
const fullParts = dateText.split("-");
const limitedParts = dateText.split("-", 3);

console.log("full split      :", JSON.stringify(fullParts));
console.log("limit 3 diye    :", JSON.stringify(limitedParts));
console.log("limit-e baki tuku:", "fele dewa hoyeche");
console.log("baki rakhar upay:", JSON.stringify(fullParts.slice(3).join("-")));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// limit prothom N ta element rakhe, baki ongsho puropuri bad jay.
