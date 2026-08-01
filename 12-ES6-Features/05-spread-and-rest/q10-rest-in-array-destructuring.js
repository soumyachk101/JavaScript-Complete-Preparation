/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q10
   ============================================================= */

// ---- QUESTION ----
// How does rest work in array destructuring, e.g.
// const [first, second, ...remaining] = someArray;?

// ---- EXPLANATION ----
// Array destructuring can pull out named elements from the front and collect
// everything left over into a rest array, as long as the rest element comes
// last in the pattern. It is the reverse of building an array literal with
// spread: here you are pulling values apart instead of putting them together.
// If there are fewer elements than named variables, the extras are simply
// missing (undefined) and remaining is just an empty array.

// ---- CODE ----
const rankings = ["gold", "silver", "bronze", "4th place", "5th place"];

const [first, second, ...remaining] = rankings;
const [onlyFirst, ...restWhenShort] = ["solo"];

console.log("first    :", first);
console.log("second   :", second);
console.log("remaining:", remaining);
console.log("onlyFirst    :", onlyFirst);
console.log("restWhenShort:", restWhenShort);

// ---- OUTPUT ----
// first    : gold
// second   : silver
// remaining: [ 'bronze', '4th place', '5th place' ]
// onlyFirst    : solo
// restWhenShort: []

// ---- ANSWER ----
// const [first, second, ...remaining] = someArray pulls out the first two
// elements by name and collects every element after them into a real array.
