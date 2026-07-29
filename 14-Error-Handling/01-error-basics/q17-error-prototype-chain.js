/* =============================================================
   14-Error-Handling / 01-error-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// What does the prototype chain of a built-in error look like?

// ---- EXPLANATION ----
// A TypeError instance inherits from TypeError.prototype, which inherits from
// Error.prototype, which inherits from Object.prototype. That chain is exactly
// why instanceof Error succeeds for every built-in error type and why they all
// share toString. Walking the chain with Object.getPrototypeOf makes the shape
// visible. The trap is that name lives on the prototype, not on the instance,
// so hasOwnProperty("name") is false.

// ---- CODE ----
const typeFailure = new TypeError("not callable");

let currentLink = Object.getPrototypeOf(typeFailure);
const chainNames = [];
while (currentLink !== null) {
  chainNames.push(currentLink.constructor.name);
  currentLink = Object.getPrototypeOf(currentLink);
}

console.log("chain:", chainNames.join(" -> "));
console.log("instanceof TypeError?", typeFailure instanceof TypeError);
console.log("instanceof Error?", typeFailure instanceof Error);
console.log("own property 'name'?", Object.prototype.hasOwnProperty.call(typeFailure, "name"));
console.log("own property 'message'?", Object.prototype.hasOwnProperty.call(typeFailure, "message"));
console.log("toString is shared with Error?",
  typeFailure.toString === Error.prototype.toString);

// ---- OUTPUT ----
// chain: TypeError -> Error -> Object
// instanceof TypeError? true
// instanceof Error? true
// own property 'name'? false
// own property 'message'? true
// toString is shared with Error? true

// ---- ANSWER ----
// Built-in errors chain through their own prototype to Error.prototype and then
// Object.prototype, which is why instanceof Error works for all of them.
