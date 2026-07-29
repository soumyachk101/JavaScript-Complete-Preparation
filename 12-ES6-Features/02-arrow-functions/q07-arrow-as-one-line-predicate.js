/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q07
   ============================================================= */

// ---- QUESTION ----
// How does a one-line arrow predicate work with filter, find, some and every?

// ---- EXPLANATION ----
// A predicate is a function that answers true or false about one element.
// Written as an arrow it is just the condition itself, because the concise body
// returns the comparison result directly.
// The same predicate can be reused: filter keeps every matching element, find
// returns the first match, some asks "any?", every asks "all?".
// The trap: a predicate must return a boolean-ish value, so never put an
// assignment (=) where you meant a comparison (===).

// ---- CODE ----
const temperatures = [12, 25, 31, 18, 27];
const isWarm = (temperature) => temperature >= 25;

console.log("all readings :", temperatures);
console.log("filter warm  :", temperatures.filter(isWarm));
console.log("find first   :", temperatures.find(isWarm));
console.log("some warm?   :", temperatures.some(isWarm));
console.log("every warm?  :", temperatures.every(isWarm));
console.log("inline predicate:", temperatures.filter((reading) => reading < 20));

// ---- OUTPUT ----
// all readings : [ 12, 25, 31, 18, 27 ]
// filter warm  : [ 25, 31, 27 ]
// find first   : 25
// some warm?   : true
// every warm?  : false
// inline predicate: [ 12, 18 ]

// ---- ANSWER ----
// A predicate arrow is just the condition expression; store it once in a const
// and reuse it across filter, find, some and every.
