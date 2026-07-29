/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you use optional chaining with array indexes?

// ---- EXPLANATION ----
// For an index you write ?.[index], keeping the question mark and dot before
// the bracket. It guards the value on the left of the bracket, so a missing
// array gives undefined instead of a TypeError.
// The same form works for any dynamic key: record?.[currentKey].
// Real-world use: reading listResponse.results?.[0] before the list arrives.
// The common trap: it does not guard the index itself — an empty array still
// returns undefined, so guard the next step as well.

// ---- CODE ----
const searchResponse = { query: "laptop", results: [{ title: "Laptop A" }] };
const emptyResponse = { query: "tablet" };

console.log("first result title =", searchResponse.results?.[0].title);
console.log("results missing entirely =", emptyResponse.results?.[0]);

const noMatchResponse = { query: "phone", results: [] };
console.log("array exists but is empty =", noMatchResponse.results?.[0]?.title);

const currentKey = "query";
console.log("dynamic key with ?.[] =", searchResponse?.[currentKey]);
console.log("dynamic key on a missing object =", emptyResponse.results?.[currentKey]);

// ---- OUTPUT ----
// first result title = Laptop A
// results missing entirely = undefined
// array exists but is empty = undefined
// dynamic key with ?.[] = laptop
// dynamic key on a missing object = undefined

// ---- ANSWER ----
// Write ?.[index], for example searchResponse.results?.[0]; it guards the value
// before the bracket and also works for dynamic keys.
