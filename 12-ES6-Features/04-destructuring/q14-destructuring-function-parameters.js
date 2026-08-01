/* =============================================================
   12-ES6-Features / 04-destructuring / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you destructure an object directly in a function's parameter list,
// and what happens when a caller omits some fields?

// ---- EXPLANATION ----
// A parameter can be a pattern instead of a plain name, so the function
// signature itself lists the fields it needs from the object it will be
// called with.
// Defaults inside the pattern (age = 18) work exactly as they do in a
// standalone destructuring statement - they fire only when that field is
// undefined.
// This exists so callers pass one options object instead of a long, order-
// sensitive argument list, and the function body never repeats options.field.
// The trap is calling the function with no argument at all: destructuring
// undefined throws, so a parameter-level pattern needs its own default object
// unless every call site is guaranteed to pass something.

// ---- CODE ----
function greet({ name, age = 18 }) {
  console.log(`Hello ${name}, age ${age}`);
}

// old way - plain object parameter, manual field access
function greetOldStyle(options) {
  const personName = options.name;
  const personAge = options.age === undefined ? 18 : options.age;
  console.log(`(old) Hello ${personName}, age ${personAge}`);
}
greetOldStyle({ name: "Ravi", age: 25 });

// new way - destructured parameter
greet({ name: "Priya", age: 30 });

// missing field falls back to the parameter default
greet({ name: "Bela" });

// extra fields on the passed object are simply ignored
greet({ name: "Chandan", age: 40, city: "Kolkata" });

// calling with no argument throws, because undefined cannot be destructured
try {
  greet();
} catch (error) {
  console.log("no-argument call error:", error.constructor.name);
}

// ---- OUTPUT ----
// (old) Hello Ravi, age 25
// Hello Priya, age 30
// Hello Bela, age 18
// Hello Chandan, age 40
// no-argument call error: TypeError

// ---- ANSWER ----
// Write the pattern in place of a parameter name to unpack an argument object
// on the way in; a field missing from the call uses its default, but calling
// with zero arguments still throws unless the pattern itself defaults to {}.
