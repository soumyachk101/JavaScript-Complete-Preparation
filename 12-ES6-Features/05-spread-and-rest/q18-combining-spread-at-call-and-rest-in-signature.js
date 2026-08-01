/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q18
   ============================================================= */

// ---- QUESTION ----
// How do spread (at the call site) and rest (in the function signature) work
// together, e.g. function describe(first, ...rest) called as describe(...someArray)?

// ---- EXPLANATION ----
// These are two different features that happen to share the ... syntax.
// At a function's definition, ...rest packs the trailing arguments into an
// array. At a call site, ...someArray unpacks an array into individual
// arguments. Chaining them means you can store a variable-length argument
// list in an array, spread it into a call, and have the function pack
// whatever it does not explicitly name back into its own rest array.

// ---- CODE ----
function describePerson(firstName, ...remainingDetails) {
  return `${firstName} has ${remainingDetails.length} more detail(s): ${remainingDetails.join(", ")}`;
}

const personDetails = ["Alice", "30", "Engineer", "Remote"];

const description = describePerson(...personDetails);

console.log("personDetails:", personDetails);
console.log("description  :", description);

// ---- OUTPUT ----
// personDetails: [ 'Alice', '30', 'Engineer', 'Remote' ]
// description  : Alice has 3 more detail(s): 30, Engineer, Remote

// ---- ANSWER ----
// describe(...someArray) unpacks the array into the call, and ...rest inside
// describe's signature re-packs everything after the named parameters.
