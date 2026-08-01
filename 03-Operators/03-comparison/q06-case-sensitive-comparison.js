/* =============================================================
   03-Operators / 03-comparison / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you compare strings for humans instead of by code unit?

// ---- EXPLANATION ----
// === and < compare raw UTF-16 code units, so "Apple" !== "apple" and every
// uppercase letter sorts before every lowercase one.
// For case-insensitive equality, normalise both sides with toLowerCase before
// comparing.
// For ordering, localeCompare knows about case, accents and language rules and
// returns a negative number, zero or a positive number - exactly what sort wants.
// An accented character can also be encoded two different ways, so call
// normalize("NFC") before comparing text that came from different sources.

// ---- CODE ----
console.log('"Apple" === "apple"        :', "Apple" === "apple");
console.log("lowercased comparison      :", "Apple".toLowerCase() === "apple".toLowerCase());

const fruitNames = ["banana", "Apple", "cherry", "apricot"];
console.log("default sort   :", [...fruitNames].sort());
console.log("localeCompare  :", [...fruitNames].sort((left, right) => left.localeCompare(right)));

console.log('"a".localeCompare("b"):', "a".localeCompare("b"));
console.log('"b".localeCompare("a"):', "b".localeCompare("a"));
console.log('"a".localeCompare("a"):', "a".localeCompare("a"));

// Two encodings of the same visible word "cafe" with an accent.
const precomposedCafe = "caf\u00e9";   // one "e with acute" character
const decomposedCafe = "cafe\u0301";  // plain "e" plus a combining accent
console.log("lengths             :", precomposedCafe.length, "vs", decomposedCafe.length);
console.log("=== equal?          :", precomposedCafe === decomposedCafe);
console.log("after normalize NFC :", precomposedCafe.normalize("NFC") === decomposedCafe.normalize("NFC"));

// Case-insensitive ordering in one call.
console.log("sensitivity base:", "Apple".localeCompare("apple", undefined, { sensitivity: "base" }));

// ---- OUTPUT ----
// "Apple" === "apple"        : false
// lowercased comparison      : true
// default sort   : [ 'Apple', 'apricot', 'banana', 'cherry' ]
// localeCompare  : [ 'Apple', 'apricot', 'banana', 'cherry' ]
// "a".localeCompare("b"): -1
// "b".localeCompare("a"): 1
// "a".localeCompare("a"): 0
// lengths             : 4 vs 5
// === equal?          : false
// after normalize NFC : true
// sensitivity base: 0

// ---- ANSWER ----
// Lowercase both sides for case-insensitive equality and use localeCompare for
// human-friendly ordering; normalize() first when accents are involved.
