/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q15
   ============================================================= */

// ---- QUESTION ----
// What is the .constructor property and why can it become wrong?

// ---- EXPLANATION ----
// Every function's .prototype object starts with a non-enumerable .constructor
// pointing back at the function, and instances read it through the chain.
// If you replace the whole prototype object — a common way to set up inheritance —
// the new object has no .constructor, so instances inherit Object as their reported
// constructor instead.
// Common trap: .constructor is just an ordinary writable property, so never trust it
// as a security or type check; restore it manually after replacing a prototype.

// ---- CODE ----
function ReportBuilder() {}
const firstBuilder = new ReportBuilder();
console.log("constructor name before:", firstBuilder.constructor.name);
console.log("constructor is own on the instance:", firstBuilder.hasOwnProperty("constructor"));

function SecondBuilder() {}
SecondBuilder.prototype = { buildReport() { return "built"; } };
const brokenBuilder = new SecondBuilder();
console.log("constructor name after replacing prototype:", brokenBuilder.constructor.name);
console.log("instanceof still works:", brokenBuilder instanceof SecondBuilder);

SecondBuilder.prototype.constructor = SecondBuilder;
const repairedBuilder = new SecondBuilder();
console.log("constructor name after repair:", repairedBuilder.constructor.name);
console.log("prototype own names:", Object.getOwnPropertyNames(SecondBuilder.prototype));

// ---- OUTPUT ----
// constructor name before: ReportBuilder
// constructor is own on the instance: false
// constructor name after replacing prototype: Object
// instanceof still works: true
// constructor name after repair: SecondBuilder
// prototype own names: [ 'buildReport', 'constructor' ]

// ---- ANSWER ----
// .constructor is a normal back-reference stored on the prototype object, and it
// breaks whenever that prototype object is replaced without restoring the link.
