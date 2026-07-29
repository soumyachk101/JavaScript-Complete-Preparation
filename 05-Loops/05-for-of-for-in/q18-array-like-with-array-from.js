/* =============================================================
   05-Loops / 05-for-of-for-in / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you loop over array-like values such as arguments or a NodeList?

// ---- EXPLANATION ----
// Array-like means numeric keys plus a length property, but no array methods.
// Some array-likes are also iterable and work with for...of directly - the
// arguments object and a browser NodeList are both in that group.
// A hand-made array-like is not iterable, so for...of throws on it.
// Array.from() converts any array-like into a real array, which then supports
// for...of, map, filter and the rest.

// ---- CODE ----
function describeArguments() {
  for (const passedValue of arguments) {
    console.log("argument:", passedValue);
  }
  console.log("argument count:", arguments.length);
}
describeArguments("alpha", "beta", 42);

const fakeNodeList = { 0: "header", 1: "main", 2: "footer", length: 3 };

try {
  for (const elementName of fakeNodeList) {
    console.log(elementName);
  }
} catch (loopError) {
  console.log("direct loop failed:", loopError.message);
}

const realElementArray = Array.from(fakeNodeList);
for (const elementName of realElementArray) {
  console.log("element:", elementName);
}
console.log("uppercased:", realElementArray.map((name) => name.toUpperCase()).join(", "));

// ---- OUTPUT ----
// argument: alpha
// argument: beta
// argument: 42
// argument count: 3
// direct loop failed: fakeNodeList is not iterable
// element: header
// element: main
// element: footer
// uppercased: HEADER, MAIN, FOOTER

// ---- ANSWER ----
// Iterable array-likes such as arguments work with for...of directly; for the
// rest, call Array.from(value) first to get a real array.
