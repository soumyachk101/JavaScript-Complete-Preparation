/* =============================================================
   09-Objects / 03-object-static-methods / Q01
   ============================================================= */

// ---- QUESTION ----
// What does Object.keys() return, and in what order?

// ---- EXPLANATION ----
// Object.keys(obj) gives an ARRAY of the object's own enumerable keys.
// Getting an array means you can use all array methods (map, filter,
// length) — that's the main benefit.
// Order: integer-like keys first (smallest to largest), then the rest of
// the string keys in insertion order.
// Keys from the prototype or symbol keys are not included here.

// ---- CODE ----
const studentMarks = {
  math: 88,
  physics: 74,
  chemistry: 91,
};

const markKeys = Object.keys(studentMarks);
console.log("keys array =", markKeys);
console.log("is an array =", Array.isArray(markKeys));
console.log("number of subjects =", markKeys.length);
console.log("first key =", markKeys[0]);

// ---- OUTPUT ----
// keys array = [ 'math', 'physics', 'chemistry' ]
// is an array = true
// number of subjects = 3
// first key = math

// ---- ANSWER ----
// Object.keys gives an array of own enumerable keys; integer keys first, the rest in insertion order.
