/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q21
   ============================================================= */

// ---- QUESTION ----
// What happens when a class is called without `new`, and how do classes protect you?

// ---- EXPLANATION ----
// A class constructor refuses to run as a plain function and throws a TypeError,
// because there is no new object for `this` to point at.
// The old constructor-function style has no such guard, so a missing `new` quietly
// produced undefined or polluted the global object — a bug class removes for free.
// Common trap: this also applies to class METHODS being detached and called alone,
// but there the error is about `this` being undefined, not about `new`.

// ---- CODE ----
class SubscriptionPlan {
  constructor(planName) {
    this.planName = planName;
  }
  describe() {
    return "plan: " + this.planName;
  }
}

const monthlyPlan = new SubscriptionPlan("monthly");
console.log("created with new:", monthlyPlan.describe());

try {
  SubscriptionPlan("yearly");
} catch (missingNewError) {
  console.log("caught calling a class without new:", missingNewError.message);
}

const detachedDescribe = monthlyPlan.describe;
try {
  detachedDescribe();
} catch (detachedError) {
  console.log("caught calling a detached method:", detachedError.message);
}

const reboundDescribe = detachedDescribe.bind(monthlyPlan);
console.log("works again after bind:", reboundDescribe());

// ---- OUTPUT ----
// created with new: plan: monthly
// caught calling a class without new: Class constructor SubscriptionPlan cannot be invoked without 'new'
// caught calling a detached method: Cannot read properties of undefined (reading 'planName')
// works again after bind: plan: monthly

// ---- ANSWER ----
// It throws a TypeError; class constructors can only be invoked with `new`, which
// removes the silent missing-new bug of old constructor functions.
