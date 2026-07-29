/* =============================================================
   09-Objects / 02-methods-and-this / Q22
   ============================================================= */

// ---- QUESTION ----
// Can you summarise all the `this` binding rules in one runnable example?

// ---- BEKKHA (Bangla) ----
// Priority order mone rakho: (1) bind/call/apply set kora this jite,
// (2) na hole dot-er baa dike-r object, (3) na hole plain call - non-strict-e
// globalThis, (4) arrow function ei shob niyom-er baire, se lexical this ney.
// Ei char ta rule diye 99% this-er bug bojha jay.

// ---- CODE ----
const ruleDemo = {
  labelText: "OBJECT",
  normalMethod() {
    return this?.labelText;
  },
};

const otherHolder = { labelText: "CALL-TARGET" };
const detachedCopy = ruleDemo.normalMethod;
const arrowMethod = () => (typeof this === "object" && this !== null ? "module-this" : "kichu na");

console.log("1. dot rule       =", ruleDemo.normalMethod());
console.log("2. call rule      =", ruleDemo.normalMethod.call(otherHolder));
console.log("3. bind rule      =", detachedCopy.bind(otherHolder)());
console.log("4. plain call     =", detachedCopy());
console.log("5. arrow lexical  =", arrowMethod());

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// bind/call > dot-er object > plain call (globalThis); arrow shob niyom-er baire.
