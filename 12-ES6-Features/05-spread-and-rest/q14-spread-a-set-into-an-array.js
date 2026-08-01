/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you convert a Set into an array with [...someSet]?

// ---- EXPLANATION ----
// A Set is iterable but is not an array - it has no map, filter, or index
// access. Spreading it walks its values in insertion order and collects them
// into a real array, giving you full array method access. This is the
// standard bridge between Set's "guaranteed unique values" behavior and
// array's general-purpose methods.

// ---- CODE ----
const uniqueTags = new Set(["js", "es6", "js", "spread", "es6"]);

const tagsArray = [...uniqueTags];

console.log("uniqueTags size:", uniqueTags.size);
console.log("tagsArray      :", tagsArray);
console.log("Array.isArray(tagsArray)?", Array.isArray(tagsArray));
console.log("tagsArray uppercase:", tagsArray.map((tag) => tag.toUpperCase()));

// ---- OUTPUT ----
// uniqueTags size: 3
// tagsArray      : [ 'js', 'es6', 'spread' ]
// Array.isArray(tagsArray)? true
// tagsArray uppercase: [ 'JS', 'ES6', 'SPREAD' ]

// ---- ANSWER ----
// [...someSet] iterates a Set's values in insertion order into a brand-new
// array, unlocking array methods that Set does not have.
