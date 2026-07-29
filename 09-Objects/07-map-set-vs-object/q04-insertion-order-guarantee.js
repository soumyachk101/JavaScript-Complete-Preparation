/* =============================================================
   09-Objects / 07-map-set-vs-object / Q04
   ============================================================= */

// ---- QUESTION ----
// Does a Map guarantee insertion order better than a plain object?

// ---- EXPLANATION ----
// A Map always iterates in the exact order the entries were inserted, whatever
// the keys are. A plain object has a special rule instead: integer-like string
// keys are listed first in ascending numeric order, and only the remaining
// string keys stay in insertion order.
// So a plain object silently reorders things like "10", "2", "1".
// Common trap: using a plain object for ranked data keyed by id and being
// surprised that the loop comes out sorted by number instead of by insertion.

// ---- CODE ----
const scoreObject = {};
scoreObject["10"] = "added first";
scoreObject["2"] = "added second";
scoreObject["banana"] = "added third";
scoreObject["1"] = "added fourth";

console.log("object key order =", Object.keys(scoreObject));

const scoreMap = new Map();
scoreMap.set("10", "added first");
scoreMap.set("2", "added second");
scoreMap.set("banana", "added third");
scoreMap.set("1", "added fourth");

console.log("map key order =", [...scoreMap.keys()]);

// updating a value does not move the entry to the end
scoreMap.set("10", "updated value");
console.log("order after update =", [...scoreMap.keys()]);

// deleting and re-adding does move it to the end
scoreMap.delete("2");
scoreMap.set("2", "re-added");
console.log("order after delete and re-add =", [...scoreMap.keys()]);

// ---- OUTPUT ----
// object key order = [ '1', '2', '10', 'banana' ]
// map key order = [ '10', '2', 'banana', '1' ]
// order after update = [ '10', '2', 'banana', '1' ]
// order after delete and re-add = [ '10', 'banana', '1', '2' ]

// ---- ANSWER ----
// Yes, a Map keeps pure insertion order for every key, while a plain object pulls integer-like keys to the front in numeric order.
