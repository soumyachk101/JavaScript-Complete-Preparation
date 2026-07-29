/* =============================================================
   09-Objects / 01-object-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you read several properties when the key names come from a list at runtime?

// ---- EXPLANATION ----
// When keys come from a loop, dot notation won't work.
// Inside the loop, currentKey is a variable, so you need bracket notation.
// This exact pattern is used everywhere — form validation, API mapping, and more.
// Remember: obj[currentKey], not obj.currentKey.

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

console.log("what happens with dot ->", studentRecord.currentKey);

// ---- OUTPUT ----
// name -> Arjun
// section -> B
// roll -> 42
// what happens with dot -> undefined

// ---- ANSWER ----
// For a key that arrives at runtime, you need bracket notation: obj[variableName].
