/* =============================================================
   09-Objects / 03-object-static-methods / Q01
   ============================================================= */

// ---- QUESTION ----
// What does Object.keys() return, and in what order?

// ---- BEKKHA (Bangla) ----
// Object.keys(obj) object-er nijer (own) enumerable key gulor ekta ARRAY dey.
// Array pele array-r shob method (map, filter, length) use kora jay - eta-i mul subidha.
// Order: integer-like key age (choto theke boro), tarpor baki string key insertion order-e.
// Prototype theke asa key ba symbol key ekhane ashe na.

// ---- CODE ----
const studentMarks = {
  math: 88,
  physics: 74,
  chemistry: 91,
};

const markKeys = Object.keys(studentMarks);
console.log("keys array =", markKeys);
console.log("type =", Array.isArray(markKeys));
console.log("koyta subject =", markKeys.length);
console.log("prothom key =", markKeys[0]);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Object.keys own enumerable key-r array dey; integer key age, baki insertion order-e.
