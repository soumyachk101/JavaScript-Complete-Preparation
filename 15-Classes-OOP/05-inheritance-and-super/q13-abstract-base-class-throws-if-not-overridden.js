/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you write a base class that forces every subclass to implement a
// certain method?

// ---- EXPLANATION ----
// JavaScript has no built-in "abstract method" keyword, so the pattern is to
// give the base method a body that just throws, describing what the subclass
// needs to provide.
// A subclass that overrides the method never hits that throw -> its own
// version runs instead, exactly like any other override.
// The trap is instantiating the base class directly and calling the method ->
// there is no subclass to provide a real implementation, so it throws by
// design.

// ---- CODE ----
class PaymentMethod {
  charge(amount) {
    throw new Error(`charge() must be implemented by a subclass, got called on ${this.constructor.name}`);
  }
}

class CreditCardPayment extends PaymentMethod {
  charge(amount) {
    return `charged ${amount} to a credit card`;
  }
}

const creditCard = new CreditCardPayment();
console.log(creditCard.charge(500));

const genericPayment = new PaymentMethod();
try {
  genericPayment.charge(500);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// charged 500 to a credit card
// caught: charge() must be implemented by a subclass, got called on PaymentMethod

// ---- ANSWER ----
// The base method's body just throws, so any subclass that fails to override
// it fails loudly the moment the method is actually called.
