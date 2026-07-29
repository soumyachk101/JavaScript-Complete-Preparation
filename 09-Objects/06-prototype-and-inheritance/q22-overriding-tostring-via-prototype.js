/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q22
   ============================================================= */

// ---- QUESTION ----
// How does overriding toString on your own prototype change string conversion?

// ---- EXPLANATION ----
// Converting an object to a string calls toString, which by default is inherited
// from Object.prototype and gives the useless "[object Object]".
// Defining toString on your own prototype shadows that inherited version, so string
// concatenation and template literals print something meaningful.
// Real-world use: readable log lines for domain objects such as money or coordinates.
// Common trap: override it on the prototype, not on each instance, and never patch
// Object.prototype itself — that leaks into every object in the program.

// ---- CODE ----
function MoneyAmount(amountValue, currencyCode) {
  this.amountValue = amountValue;
  this.currencyCode = currencyCode;
}

const beforeOverride = new MoneyAmount(120, "INR");
console.log("default conversion:", String(beforeOverride));

MoneyAmount.prototype.toString = function () {
  return this.amountValue + " " + this.currencyCode;
};

const afterOverride = new MoneyAmount(120, "INR");
console.log("after override, String():", String(afterOverride));
console.log("after override, template literal:", `price is ${afterOverride}`);
console.log("old instance also updated:", String(beforeOverride));
console.log("toString is own on the instance:", afterOverride.hasOwnProperty("toString"));
console.log("prototype own names:", Object.getOwnPropertyNames(MoneyAmount.prototype));
console.log("plain objects are unaffected:", String({ untouched: true }));

// ---- OUTPUT ----
// default conversion: [object Object]
// after override, String(): 120 INR
// after override, template literal: price is 120 INR
// old instance also updated: 120 INR
// toString is own on the instance: false
// prototype own names: [ 'constructor', 'toString' ]
// plain objects are unaffected: [object Object]

// ---- ANSWER ----
// Your prototype's toString shadows Object.prototype.toString, so every instance
// converts to the readable string you defined.
