/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q19
   ============================================================= */

// ---- QUESTION ----
// Which jobs still need a normal function instead of an arrow?

// ---- EXPLANATION ----
// Use a normal function whenever the function must receive this from its caller:
// object methods, prototype methods, and callbacks a library invokes with an
// explicit receiver such as call, apply or a thisArg.
// Constructors need new, and generators need function*, and an arrow can be
// neither - a generator arrow is not even valid syntax.
// Everywhere else - short callbacks, predicates, transforms - the arrow is the
// better default.
// The trap: "always use arrows" style rules quietly break exactly these cases.

// ---- CODE ----
const settings = {
  theme: "dark",
  getTheme() {
    return this.theme;
  },
};

function Counter(startValue) {
  this.value = startValue;
}
Counter.prototype.increment = function () {
  this.value += 1;
  return this.value;
};

function* idGenerator() {
  yield 1;
  yield 2;
}

function describeReceiver() {
  return "receiver theme is " + this.theme;
}

console.log("object method     :", settings.getTheme());
const counter = new Counter(10);
console.log("prototype method  :", counter.increment(), counter.increment());
console.log("generator values  :", [...idGenerator()]);
console.log("call with receiver:", describeReceiver.call(settings));

try {
  new Function("const brokenGenerator = *() => {};");
} catch (error) {
  console.log("generator arrow   ->", error.constructor.name);
}

// ---- OUTPUT ----
// object method     : dark
// prototype method  : 11 12
// generator values  : [ 1, 2 ]
// call with receiver: receiver theme is dark
// generator arrow   -> SyntaxError

// ---- ANSWER ----
// Keep normal functions for object and prototype methods, anything called with an
// explicit receiver, constructors and generators; use arrows for callbacks.
