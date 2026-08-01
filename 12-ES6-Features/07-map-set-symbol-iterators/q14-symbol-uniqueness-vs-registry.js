/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q14
   ============================================================= */

// ---- QUESTION ----
// Why are two symbols created with the same description not equal, and how
// does Symbol.for change that?

// ---- EXPLANATION ----
// Symbol("x") always mints a brand-new, unique value - the description
// "x" is not an identifier, so calling Symbol("x") twice gives two
// different symbols that are never === to each other. Symbol.for("x") is
// different: it looks up (or creates) a symbol in a global registry keyed
// by that string, so calling Symbol.for("x") again returns the exact same
// symbol. Symbol.keyFor does the reverse lookup, but only works for
// registry symbols, not ones made with plain Symbol().

// ---- CODE ----
const firstXSymbol = Symbol("x");
const secondXSymbol = Symbol("x");
console.log("same description, still equal?", firstXSymbol === secondXSymbol);
console.log("descriptions match:", firstXSymbol.description === secondXSymbol.description);

const registrySymbolOne = Symbol.for("x");
const registrySymbolTwo = Symbol.for("x");
console.log("global registry symbols equal?", registrySymbolOne === registrySymbolTwo);
console.log("registry symbol differs from local one:", registrySymbolOne === firstXSymbol);

console.log("key back from registry symbol:", Symbol.keyFor(registrySymbolOne));
console.log("key back from local (non-registered) symbol:", Symbol.keyFor(firstXSymbol));

// ---- OUTPUT ----
// same description, still equal? false
// descriptions match: true
// global registry symbols equal? true
// registry symbol differs from local one: false
// key back from registry symbol: x
// key back from local (non-registered) symbol: undefined

// ---- ANSWER ----
// Symbol("x") is always unique even with a matching description;
// Symbol.for("x") shares one symbol per string via the global registry, so
// repeated calls with the same key return the identical symbol.
