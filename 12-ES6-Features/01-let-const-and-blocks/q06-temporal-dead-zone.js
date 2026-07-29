/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q06
   ============================================================= */

// ---- QUESTION ----
// What exactly is the temporal dead zone, and why does typeof stop being safe
// inside it?

// ---- EXPLANATION ----
// The temporal dead zone is the stretch of time between entering a scope and
// executing the let or const declaration inside it.
// During that stretch the name exists but has no value slot yet, so any read
// throws a ReferenceError.
// Even typeof throws, which is unusual: typeof on a name that was never
// declared anywhere still safely returns the string "undefined".
// The zone is about time, not about line position - a function defined above
// the declaration works fine as long as you call it afterwards.
// The trap is using typeof as a "does this exist" guard and being surprised
// when it throws.

// ---- CODE ----
console.log("typeof a name that was never declared:", typeof neverDeclaredAnywhere);

{
  try {
    console.log(typeof pendingValue);
  } catch (error) {
    console.log("typeof inside the dead zone ->", error.constructor.name + ":", error.message);
  }
  let pendingValue = "now initialized";
  console.log("after the declaration line:", pendingValue, "|", typeof pendingValue);
}

function readLateBinding() {
  return lateBinding;
}

try {
  readLateBinding();
} catch (error) {
  console.log("called too early ->", error.constructor.name + ":", error.message);
}

let lateBinding = "ready";
console.log("same function called later:", readLateBinding());

// ---- OUTPUT ----
// typeof a name that was never declared: undefined
// typeof inside the dead zone -> ReferenceError: Cannot access 'pendingValue' before initialization
// after the declaration line: now initialized | string
// called too early -> ReferenceError: Cannot access 'lateBinding' before initialization
// same function called later: ready

// ---- ANSWER ----
// The temporal dead zone is the time from entering a scope until the let or
// const line runs, and every read in it throws - typeof included.
