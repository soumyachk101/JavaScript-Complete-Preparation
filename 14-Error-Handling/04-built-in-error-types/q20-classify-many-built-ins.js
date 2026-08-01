/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q20
   ============================================================= */

// ---- QUESTION ----
// Can you trigger several different built-in error types from one place and
// classify each one, including whether it is a bug or bad input?

// ---- EXPLANATION ----
// Built-in errors split into two useful groups. ReferenceError and most
// TypeErrors mean the code itself is wrong, so a catch block should not paper
// over them. RangeError, SyntaxError and URIError usually mean the data was
// bad, and those are worth handling and recovering from.
// Classifying on the way out of a boundary keeps that decision in one place.
// Note that a TypeError from a Symbol conversion is bad data, not a code bug,
// so a single rule per type is a guideline and not a law.

// ---- CODE ----
const riskyOperations = [
  ["symbol to string", () => `label: ${Symbol("id")}`],
  ["fractional length", () => new Array(1.5)],
  ["truncated escape", () => decodeURI("%E0%A4%A")],
  ["broken json", () => JSON.parse("[1,")],
  ["missing binding", () => undeclaredSettingsObject.value],
  ["runtime parse", () => new Function("return 1 +* 2;")],
  ["all good", () => "works fine"],
];

const dataProblemTypes = new Set(["RangeError", "SyntaxError", "URIError"]);

function classifyOperation(operationName, riskyOperation) {
  try {
    riskyOperation();
    return { operationName, kind: "success", errorName: "-" };
  } catch (caught) {
    const errorName = caught instanceof Error ? caught.name : "NonError";
    const kind = dataProblemTypes.has(errorName) ? "bad input" : "code bug";
    return { operationName, kind, errorName };
  }
}

const results = riskyOperations.map(([name, operation]) => classifyOperation(name, operation));

for (const result of results) {
  console.log(
    result.operationName.padEnd(18),
    result.errorName.padEnd(15),
    result.kind
  );
}

console.log("bad input count:", results.filter((row) => row.kind === "bad input").length);
console.log("code bug count :", results.filter((row) => row.kind === "code bug").length);
console.log("distinct error types:", new Set(results.map((row) => row.errorName)).size - 1);

// ---- OUTPUT ----
// symbol to string   TypeError       code bug
// fractional length  RangeError      bad input
// truncated escape   URIError        bad input
// broken json        SyntaxError     bad input
// missing binding    ReferenceError  code bug
// runtime parse      SyntaxError     bad input
// all good           -               success
// bad input count: 4
// code bug count : 2
// distinct error types: 5

// ---- ANSWER ----
// Grouping the built-ins into "bad input" (RangeError, SyntaxError, URIError)
// and "code bug" (ReferenceError, most TypeErrors) turns a catch block into a
// real decision instead of a blanket swallow.
