/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q16
   ============================================================= */

// ---- QUESTION ----
// What happens to functions, undefined and symbols during JSON.stringify?

// ---- EXPLANATION ----
// JSON has no way to describe a function, undefined or a symbol, so stringify
// silently drops those keys from an object.
// Inside an ARRAY it cannot drop a slot without shifting the rest, so it writes
// null in that position instead.
// Real-world use: explains why a saved object comes back missing its methods.
// The common trap: nothing throws — the loss is silent, so a method you relied
// on is simply gone after a round trip.

// ---- CODE ----
const taskRecord = {
  title: "Write notes",
  done: false,
  markDone() { this.done = true; },
  assignedTo: undefined,
  [Symbol("internalId")]: 99,
  nextStep: null,
};

console.log("object form:", JSON.stringify(taskRecord));
console.log("null survives =", "nextStep" in JSON.parse(JSON.stringify(taskRecord)));

const mixedList = [1, undefined, () => "hello", Symbol("tag"), "text"];
console.log("array form:", JSON.stringify(mixedList));

console.log("a bare function =", JSON.stringify(function namedFunction() {}));
console.log("a bare undefined =", JSON.stringify(undefined));

// ---- OUTPUT ----
// object form: {"title":"Write notes","done":false,"nextStep":null}
// null survives = true
// array form: [1,null,null,null,"text"]
// a bare function = undefined
// a bare undefined = undefined

// ---- ANSWER ----
// They are dropped from objects and become null inside arrays; null is the only
// one of these that JSON can represent, and the loss happens silently.
