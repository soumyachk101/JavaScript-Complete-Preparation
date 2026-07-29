/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q05
   ============================================================= */

// ---- QUESTION ----
// If a variable is not found inside a function, where does JavaScript look next?

// ---- EXPLANATION ----
// It walks outward through the scope chain: the enclosing function, then the
// one enclosing that, and finally the global scope. If it is nowhere, you get
// a ReferenceError.
// Inner scopes can read outer variables, but outer scopes can never see inner
// ones - the search only goes one direction.

// ---- CODE ----
const companyName = "Acme";           // global

function outerFunction() {
  const departmentName = "Engineering";

  function innerFunction() {
    const employeeName = "Soumya";
    console.log("inner can see all three:", employeeName, departmentName, companyName);
  }

  innerFunction();

  try {
    console.log(employeeName);
  } catch (error) {
    console.log("outer cannot see inner:", error.constructor.name);
  }
}

outerFunction();

// ---- OUTPUT ----
// inner can see all three: Soumya Engineering Acme
// outer cannot see inner: ReferenceError

// ---- ANSWER ----
// It searches outward through the scope chain up to global; inner can read
// outer, never the reverse.
