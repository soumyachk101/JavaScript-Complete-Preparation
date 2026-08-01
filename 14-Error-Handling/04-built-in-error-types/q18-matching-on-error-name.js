/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q18
   ============================================================= */

// ---- QUESTION ----
// When is matching on error.name as a string better than instanceof?

// ---- EXPLANATION ----
// instanceof compares prototype chains, so it only works when the error was
// created by the very same constructor your code can see.
// An error that crossed a boundary - parsed back from JSON, sent through a
// worker message, or created in another realm such as an iframe or vm context -
// keeps its .name string but loses the prototype link, so instanceof says false.
// error.name is a plain string that survives all of that, which makes it the
// robust check at boundaries. Inside one module, instanceof is still clearer.

// ---- CODE ----
const serialisedError = JSON.stringify({ name: "TypeError", message: "wrong type" });
const revivedError = JSON.parse(serialisedError);

console.log("revived name           :", revivedError.name);
console.log("instanceof TypeError   :", revivedError instanceof TypeError);
console.log("instanceof Error       :", revivedError instanceof Error);
console.log("name === 'TypeError'   :", revivedError.name === "TypeError");

function classifyByName(errorLike) {
  switch (errorLike.name) {
    case "TypeError":
      return "wrong type - check the value you passed";
    case "RangeError":
      return "value out of range - clamp it";
    case "SyntaxError":
      return "unparsable text - validate the input";
    default:
      return `unhandled: ${errorLike.name}`;
  }
}

console.log("revived      ->", classifyByName(revivedError));
console.log("real range   ->", classifyByName(new RangeError("too big")));
console.log("real uri     ->", classifyByName(new URIError("bad escape")));

// ---- OUTPUT ----
// revived name           : TypeError
// instanceof TypeError   : false
// instanceof Error       : false
// name === 'TypeError'   : true
// revived      -> wrong type - check the value you passed
// real range   -> value out of range - clamp it
// real uri     -> unhandled: URIError

// ---- ANSWER ----
// Match on error.name when the error may have crossed a realm or a
// serialisation boundary, because instanceof needs the original prototype chain.
