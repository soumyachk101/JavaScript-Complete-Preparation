/* =============================================================
   09-Objects / 01-object-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// Why is `obj.key === undefined` a bad way to test whether a property exists?

// ---- EXPLANATION ----
// Two different situations both give undefined: (1) the key doesn't exist,
// (2) the key exists but its value is undefined. The === undefined check
// can't tell these two apart.
// So you can't tell whether "the user didn't provide a middleName" or "the
// middleName field doesn't exist at all".
// To check existence properly, you need Object.hasOwn or the in operator.

// ---- CODE ----
const formInput = {
  firstName: "Rahul",
  middleName: undefined,
};

console.log("middleName === undefined ->", formInput.middleName === undefined);
console.log("lastName  === undefined ->", formInput.lastName === undefined);
console.log("hasOwn middleName ->", Object.hasOwn(formInput, "middleName"));
console.log("hasOwn lastName   ->", Object.hasOwn(formInput, "lastName"));

// ---- OUTPUT ----
// middleName === undefined -> true
// lastName  === undefined -> true
// hasOwn middleName -> true
// hasOwn lastName   -> false

// ---- ANSWER ----
// An undefined check can't tell "key doesn't exist" apart from "value is undefined"; use hasOwn instead.
