/* =============================================================
   15-Classes-OOP / 01-class-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens if you call a class like a normal function, without `new`?

// ---- EXPLANATION ----
// A class constructor refuses to run without `new` and throws a TypeError.
// This is a deliberate safety feature added with class syntax.
// The old constructor-function style has no such protection: calling it without
// `new` silently returns `undefined` and leaks properties onto the global object.
// The trap is copying an old constructor function and assuming both behave alike.

// ---- CODE ----
class PaymentCard {
  constructor(cardBrand) {
    this.cardBrand = cardBrand;
  }
}

function LegacyPaymentCard(cardBrand) {
  this.cardBrand = cardBrand;
}

try {
  const missingNew = PaymentCard("visa");
  console.log("this never runs:", missingNew);
} catch (error) {
  console.log("calling a class without new throws:", error.constructor.name);
  console.log("the reason given:", error.message);
}

const legacyResult = LegacyPaymentCard("mastercard");
console.log("the old style returns:", legacyResult);
console.log("and it leaked onto globalThis:", globalThis.cardBrand);
console.log("with new, the class works normally:", new PaymentCard("visa").cardBrand);

// ---- OUTPUT ----
// calling a class without new throws: TypeError
// the reason given: Class constructor PaymentCard cannot be invoked without 'new'
// the old style returns: undefined
// and it leaked onto globalThis: mastercard
// with new, the class works normally: visa

// ---- ANSWER ----
// A class always requires `new` and throws a TypeError otherwise, unlike old
// constructor functions which fail silently.
