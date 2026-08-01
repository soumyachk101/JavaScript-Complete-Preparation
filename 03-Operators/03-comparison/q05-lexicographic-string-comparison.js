/* =============================================================
   03-Operators / 03-comparison / Q05
   ============================================================= */

// ---- QUESTION ----
// Why is "10" < "9" true?

// ---- EXPLANATION ----
// When both operands are strings, JavaScript compares them lexicographically -
// character by character using the UTF-16 code unit of each character, exactly
// like dictionary order.
// "1" has code 49 and "9" has code 57, so the very first character already
// decides: "10" comes before "9" and the rest is never examined.
// The same rule makes "apple" < "banana" true and "Zebra" < "apple" true, since
// uppercase letters have lower codes than lowercase ones.
// Convert to numbers whenever you mean numeric order.

// ---- CODE ----
console.log('"10" < "9"   :', "10" < "9");
console.log("10 < 9       :", 10 < 9);
console.log('"1".charCodeAt(0):', "1".charCodeAt(0), '| "9".charCodeAt(0):', "9".charCodeAt(0));

console.log('"apple" < "banana" :', "apple" < "banana");
console.log('"apple" < "apricot":', "apple" < "apricot");
console.log('"Zebra" < "apple"  :', "Zebra" < "apple");
console.log('"Z".charCodeAt(0):', "Z".charCodeAt(0), '| "a".charCodeAt(0):', "a".charCodeAt(0));

// A prefix is always smaller than the longer string.
console.log('"car" < "carpet" :', "car" < "carpet");

// Version strings are the classic real-world bug.
console.log('"1.10.0" > "1.9.0" :', "1.10.0" > "1.9.0");
const parseVersion = (versionText) => versionText.split(".").map(Number);
const [firstMajor, firstMinor] = parseVersion("1.10.0");
const [secondMajor, secondMinor] = parseVersion("1.9.0");
console.log("numeric compare    :", firstMajor > secondMajor || (firstMajor === secondMajor && firstMinor > secondMinor));

// ---- OUTPUT ----
// "10" < "9"   : true
// 10 < 9       : false
// "1".charCodeAt(0): 49 | "9".charCodeAt(0): 57
// "apple" < "banana" : true
// "apple" < "apricot": true
// "Zebra" < "apple"  : true
// "Z".charCodeAt(0): 90 | "a".charCodeAt(0): 97
// "car" < "carpet" : true
// "1.10.0" > "1.9.0" : false
// numeric compare    : true

// ---- ANSWER ----
// Two strings compare character by character by code unit, so "10" < "9";
// convert to numbers for numeric ordering.
