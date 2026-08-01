/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q06
   ============================================================= */

// ---- QUESTION ----
// Why is a getter called without parentheses at the call site?

// ---- EXPLANATION ----
// A getter is not stored as a callable function property on the instance ->
// it is defined as an accessor descriptor, so property access itself
// triggers the function.
// Writing parentheses after it would try to call whatever value the getter
// returned, which is usually not a function and throws.
// The trap is copying method-call habits onto getters -> `instance.total()`
// looks natural but is wrong if total is a getter, not a method.

// ---- CODE ----
class Invoice {
  constructor(items) {
    this.items = items;
  }

  get total() {
    return this.items.reduce((sum, item) => sum + item, 0);
  }
}

const invoice = new Invoice([100, 250, 50]);
console.log("correct getter access:", invoice.total);

try {
  invoice.total();
} catch (error) {
  console.log("calling it like a method throws:", error.constructor.name);
}

console.log("typeof invoice.total:", typeof invoice.total);

// ---- OUTPUT ----
// correct getter access: 400
// calling it like a method throws: TypeError
// typeof invoice.total: number

// ---- ANSWER ----
// A getter fires on property access itself, so it is read like a plain
// property; calling it with () tries to invoke its returned value instead.
