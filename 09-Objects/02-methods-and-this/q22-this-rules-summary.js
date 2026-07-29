/* =============================================================
   09-Objects / 02-methods-and-this / Q22
   ============================================================= */

// ---- QUESTION ----
// Can you summarise all the `this` binding rules in one runnable example?

// ---- EXPLANATION ----
// Remember the priority order: (1) this set by bind/call/apply wins,
// (2) otherwise the object to the left of the dot, (3) otherwise a plain
// call — globalThis in non-strict mode, (4) an arrow function is outside
// all these rules, it takes a lexical this.
// These four rules explain 99% of this-related bugs.

// ---- CODE ----
const ruleDemo = {
  labelText: "OBJECT",
  normalMethod() {
    return this?.labelText;
  },
};

const otherHolder = { labelText: "CALL-TARGET" };
const detachedCopy = ruleDemo.normalMethod;
const arrowMethod = () => (typeof this === "object" && this !== null ? "module-this" : "nothing");

console.log("1. dot rule       =", ruleDemo.normalMethod());
console.log("2. call rule      =", ruleDemo.normalMethod.call(otherHolder));
console.log("3. bind rule      =", detachedCopy.bind(otherHolder)());
console.log("4. plain call     =", detachedCopy());
console.log("5. arrow lexical  =", arrowMethod());

// ---- OUTPUT ----
// 1. dot rule       = OBJECT
// 2. call rule      = CALL-TARGET
// 3. bind rule      = CALL-TARGET
// 4. plain call     = undefined
// 5. arrow lexical  = module-this

// ---- ANSWER ----
// bind/call > the dot's object > a plain call (globalThis); an arrow function is outside all these rules.
