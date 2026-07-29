/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q10
   ============================================================= */

// ---- QUESTION ----
// How do default parameter values behave in an arrow function?

// ---- EXPLANATION ----
// Arrows support default parameters exactly like normal functions: the default
// is used only when the argument is undefined, never for null, 0 or "".
// A default may be an expression and may refer to a parameter declared before
// it, because parameters are initialised left to right.
// The rule to remember: a parameter with a default always needs parentheses,
// even if it is the only parameter.
// The trap: passing null does not trigger the default, so a null slips straight
// through into the body.

// ---- CODE ----
const greet = (name = "guest") => "Hello, " + name;
const buildTag = (label, slug = label.toLowerCase()) => label + " (" + slug + ")";
const applyDiscount = (price, percent = 10) => price - (price * percent) / 100;

console.log("no argument   :", greet());
console.log("undefined     :", greet(undefined));
console.log("null passed   :", greet(null));
console.log("empty string  :", greet(""));
console.log("default uses earlier param:", buildTag("Frontend"));
console.log("explicit slug :", buildTag("Frontend", "fe"));
console.log("default percent:", applyDiscount(200));
console.log("percent 0     :", applyDiscount(200, 0));

// ---- OUTPUT ----
// no argument   : Hello, guest
// undefined     : Hello, guest
// null passed   : Hello, null
// empty string  : Hello,
// default uses earlier param: Frontend (frontend)
// explicit slug : Frontend (fe)
// default percent: 180
// percent 0     : 200

// ---- ANSWER ----
// Defaults work the same as in normal functions - they fire only for undefined -
// and a defaulted parameter always requires parentheses.
