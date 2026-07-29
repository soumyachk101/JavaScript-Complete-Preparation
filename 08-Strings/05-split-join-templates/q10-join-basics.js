/* =============================================================
   08-Strings / 05-split-join-templates / Q10
   ============================================================= */

// ---- QUESTION ----
// How does join(separator) build one string out of an array?

// ---- BEKKHA (Bangla) ----
// join() split()-er ulto kaj kore: array theke ekta string banay.
// Separator shudhu element-er MAJHE bosay, shuru ba shesh-e noy.
// Tai n ta element hole separator boshe (n - 1) bar.
// Array itself change hoy na, notun string return hoy.

// ---- CODE ----
const skillList = ["html", "css", "javascript"];
const dashJoined = skillList.join(" - ");
const arrowJoined = skillList.join(" -> ");

console.log("mul array       :", JSON.stringify(skillList));
console.log("dash diye join  :", dashJoined);
console.log("arrow diye join :", arrowJoined);
console.log("koyta separator :", skillList.length - 1);
console.log("array ekhono    :", JSON.stringify(skillList));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// join(sep) array-r element-gulo majhe sep bosiye ek string banay; array ochol thake.
