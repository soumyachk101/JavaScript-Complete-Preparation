/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q08
   ============================================================= */

// ---- QUESTION ----
// Why do you need parentheses when an arrow function returns an object literal?

// ---- EXPLANATION ----
// When you see { right after an arrow, JavaScript thinks a function BODY is starting,
// not an object literal. So n => { id: n } looks like a syntax problem.
// Solution: wrap the object in parentheses -> n => ({ id: n }).
// The parentheses tell JavaScript "this is an expression, not a body".

// ---- CODE ----
const rollNumbers = [11, 12, 13];

const functionKeywordWay = rollNumbers.map(function (currentRoll) {
  return { roll: currentRoll };
});
const parenthesisWay = rollNumbers.map((currentRoll) => ({ roll: currentRoll, present: true }));

console.log("using function keyword ->", functionKeywordWay);
console.log("using arrow + parens ->", parenthesisWay);
console.log("first object's roll ->", parenthesisWay[0].roll);

// ---- OUTPUT ----
// using function keyword -> [ { roll: 11 }, { roll: 12 }, { roll: 13 } ]
// using arrow + parens -> [
//   { roll: 11, present: true },
//   { roll: 12, present: true },
//   { roll: 13, present: true }
// ]
// first object's roll -> 11

// ---- ANSWER ----
// To return an object from an arrow function you need ({ ... }) parentheses, otherwise it's read as a body.
