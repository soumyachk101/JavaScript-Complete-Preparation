/* =============================================================
   05-Loops / 05-for-of-for-in / Q02
   ============================================================= */

// ---- QUESTION ----
// What does `for...in` give you on each iteration?

// ---- EXPLANATION ----
// It gives you the KEY (the property name), not the value. To get the
// value, you need to write object[key].
// This was designed for objects — not for arrays (see the next question).

// ---- CODE ----
const studentInfo = { name: "Soumya", age: 25, city: "Kolkata" };

for (const propertyName in studentInfo) {
  console.log(propertyName, "->", studentInfo[propertyName]);
}

// ---- OUTPUT ----
// name -> Soumya
// age -> 25
// city -> Kolkata

// ---- ANSWER ----
// for...in gives keys; you need obj[key] to get the value.
