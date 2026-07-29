/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q11
   ============================================================= */

// ---- QUESTION ----
// What does JSON.parse() do, and what happens on invalid JSON?

// ---- EXPLANATION ----
// JSON.parse reads a JSON string and builds the matching JavaScript value —
// the reverse of JSON.stringify.
// JSON is stricter than JavaScript source: keys must be in double quotes,
// single quotes are illegal, and trailing commas are not allowed.
// Real-world use: turning a fetch response body into a usable object.
// The common trap: bad input throws a SyntaxError, so parsing anything that
// came from outside your program belongs in a try/catch.

// ---- CODE ----
const validJson = '{"city":"Kolkata","population":4500000,"metro":true,"zones":["north","south"]}';
const cityRecord = JSON.parse(validJson);

console.log("parsed type =", typeof cityRecord);
console.log("city =", cityRecord.city);
console.log("nested array item =", cityRecord.zones[1]);
console.log("numbers come back as numbers =", cityRecord.population + 1);

const brokenJson = "{'city':'Kolkata'}";
try {
  JSON.parse(brokenJson);
} catch (parseError) {
  console.log("caught ->", parseError.name);
}

// ---- OUTPUT ----
// parsed type = object
// city = Kolkata
// nested array item = south
// numbers come back as numbers = 4500001
// caught -> SyntaxError

// ---- ANSWER ----
// JSON.parse converts JSON text back into a JavaScript value and throws a
// SyntaxError on malformed input, so wrap untrusted input in try/catch.
