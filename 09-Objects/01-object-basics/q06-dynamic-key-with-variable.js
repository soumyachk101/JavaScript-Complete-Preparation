/* =============================================================
   09-Objects / 01-object-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you read several properties when the key names come from a list at runtime?

// ---- BEKKHA (Bangla) ----
// Jokhon key gulo loop theke ashe, tokhon dot notation kaj korbe na.
// Loop-er bhitor currentKey ekta variable, tai bracket notation lagbe.
// Ei pattern-tai form validation, API mapping shob jaygay use hoy.
// Mone rakho: obj[currentKey], obj.currentKey noy.

// ---- CODE ----
const studentRecord = {
  name: "Arjun",
  roll: 42,
  section: "B",
};

const fieldsToPrint = ["name", "section", "roll"];

for (const currentKey of fieldsToPrint) {
  console.log(currentKey, "->", studentRecord[currentKey]);
}

console.log("dot dile ki hoy ->", studentRecord.currentKey);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Runtime-e ashа key-r jonno bracket notation lagbe: obj[variableName].
