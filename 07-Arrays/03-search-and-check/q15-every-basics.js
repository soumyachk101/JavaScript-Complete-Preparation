/* =============================================================
   07-Arrays / 03-search-and-check / Q15
   ============================================================= */

// ---- QUESTION ----
// Use every() to validate that all form fields are filled, and show how every()
// returns false as soon as one element fails the condition.

// ---- EXPLANATION ----
// every() returns true only when ALL elements pass the predicate.
// If even one fails, it returns false immediately and doesn't check the remaining elements.
// some() and every() are opposites of each other: "at least one" vs. "all of them".
// Trap: writing "=" (assignment) in the predicate instead of "===" causes a bug.
// Another trap: every() returning true doesn't tell you whether the array was empty - check that separately.

// ---- CODE ----
const filledFormFields = [
  { label: "name", value: "Sumi" },
  { label: "email", value: "sumi@mail.com" },
  { label: "phone", value: "01700000000" },
];

const partialFormFields = [
  { label: "name", value: "Rahim" },
  { label: "email", value: "" },
  { label: "phone", value: "01800000000" },
];

function isFieldFilled(field) {
  return field.value.trim().length > 0;
}

console.log("Step 1 - filled form field count:", filledFormFields.length);
console.log("Step 2 - all filled form fields valid?", filledFormFields.every(isFieldFilled));
console.log("Step 3 - all partial form fields valid?", partialFormFields.every(isFieldFilled));

const emptyFieldLabels = partialFormFields.filter((field) => !isFieldFilled(field)).map((field) => field.label);
console.log("Step 4 - which fields are empty:", emptyFieldLabels);

const ageValues = [21, 34, 19, 45];
console.log("Step 5 - ages:", ageValues);
console.log("Step 6 - everyone is an adult (>= 18)?", ageValues.every((age) => age >= 18));
console.log("Step 7 - everyone is over 30?", ageValues.every((age) => age > 30));
console.log("Step 8 - someone is over 30?", ageValues.some((age) => age > 30));

console.log("Step 9 - every is the opposite of some:", ageValues.every((age) => age > 30) === !ageValues.some((age) => age <= 30));

// ---- OUTPUT ----
// Step 1 - filled form field count: 3
// Step 2 - all filled form fields valid? true
// Step 3 - all partial form fields valid? false
// Step 4 - which fields are empty: [ 'email' ]
// Step 5 - ages: [ 21, 34, 19, 45 ]
// Step 6 - everyone is an adult (>= 18)? true
// Step 7 - everyone is over 30? false
// Step 8 - someone is over 30? true
// Step 9 - every is the opposite of some: true

// ---- ANSWER ----
// every() returns true only when all elements pass the condition, and false as soon as one fails.
// every(p) and !some(not p) are equivalent - both follow De Morgan's rule.
