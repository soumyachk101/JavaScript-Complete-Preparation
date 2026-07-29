/* =============================================================
   09-Objects / 01-object-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// What do you get when you read a property that does not exist?

// ---- BEKKHA (Bangla) ----
// Na thaka property porle JS error dey na, chup chap undefined dey.
// Eta subidha o bipod dutoi - typo korle bujhtei parba na, sudhu undefined pabe.
// Tai spelling bhul dhora porar jonno "in" ba Object.hasOwn check use koro.
// Ek level porjonto safe, kintu tar por dot dile TypeError ashe.

// ---- CODE ----
const weatherReport = {
  city: "Kolkata",
  temperature: 34,
};

console.log("thaka key =", weatherReport.temperature);
console.log("na thaka key =", weatherReport.humidity);
console.log("typo kora key =", weatherReport.Temperature);
console.log("undefined ki? ->", weatherReport.humidity === undefined);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Na thaka property porle error noy, undefined pawa jay - tai typo lukiye thake.
