/* =============================================================
   06-Functions / 03-arrow-functions / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens if you try to use an arrow function as a constructor with the `new` keyword?

// ---- EXPLANATION ----
// For `new` to work, a function needs an internal [[Construct]] method.
// An arrow function doesn't have that -- it has no own `this`, no prototype, so it can't be a constructor.
// Writing `new ArrowFn()` immediately throws TypeError: X is not a constructor.
// Common bug: converting old code like `function Person(){}` into an arrow --
// then `new Person()` breaks. Use a normal function or `class` to create objects.

// ---- CODE ----
function NormalUser(userName) {
  this.userName = userName;
}
const ArrowUser = (userName) => {
  this.userName = userName;
};

const normalInstance = new NormalUser("Soumya");
console.log("normal constructor works:", normalInstance.userName);

try {
  const arrowInstance = new ArrowUser("Soumya");
  console.log("this line never runs:", arrowInstance);
} catch (err) {
  console.log("caught error name:", err.name);
  console.log("caught error message:", err.message);
}

// ---- OUTPUT ----
// normal constructor works: Soumya
// caught error name: TypeError
// caught error message: ArrowUser is not a constructor

// ---- ANSWER ----
// An arrow function cannot be called with `new`, it gives TypeError: not a constructor.
// Use a normal function or a class to create objects.
