/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q07
   ============================================================= */

// ---- QUESTION ----
// In what order does JavaScript search for a method across the chain?

// ---- EXPLANATION ----
// Lookup always starts at the object itself, then the direct prototype, then that
// object's prototype, and stops at the FIRST match found.
// Nothing further up the chain is consulted once a match is found, so the nearest
// definition always wins.
// Common trap: people expect the "most specific class" to win by some ranking, but
// the rule is purely positional — whoever is closest in the chain answers first.

// ---- CODE ----
const topLevelHandler = { respond() { return "top level"; } };
const middleHandler = Object.create(topLevelHandler);
middleHandler.respond = function () { return "middle level"; };
const leafHandler = Object.create(middleHandler);

console.log("leaf has own respond:", Object.prototype.hasOwnProperty.call(leafHandler, "respond"));
console.log("leaf respond resolves to:", leafHandler.respond());

leafHandler.respond = function () { return "leaf level"; };
console.log("after adding an own method:", leafHandler.respond());

delete leafHandler.respond;
console.log("after deleting the own method:", leafHandler.respond());

delete middleHandler.respond;
console.log("after deleting the middle method:", leafHandler.respond());

// ---- OUTPUT ----
// leaf has own respond: false
// leaf respond resolves to: middle level
// after adding an own method: leaf level
// after deleting the own method: middle level
// after deleting the middle method: top level

// ---- ANSWER ----
// The search goes own object -> prototype -> prototype of prototype, and the first
// object in that order that has the key supplies the method.
