/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q04
   ============================================================= */

// ---- QUESTION ----
// How do methods combine their parameters with the instance state?

// ---- EXPLANATION ----
// A method reads two sources: the arguments it is given and the fields on `this`.
// Keeping changing values as arguments and stable values as fields is what makes a
// class worth using at all.
// The trap is passing a value as an argument that the instance already holds ->
// the two copies then drift apart.

// ---- CODE ----
class DiscountCalculator {
  constructor(discountPercent) {
    this.discountPercent = discountPercent;
  }

  applyTo(priceInRupees) {
    const discountAmount = (priceInRupees * this.discountPercent) / 100;
    return priceInRupees - discountAmount;
  }

  applyToMany(priceList) {
    return priceList.map((priceInRupees) => this.applyTo(priceInRupees));
  }
}

const festiveDiscount = new DiscountCalculator(20);
console.log("single price 1000 ->", festiveDiscount.applyTo(1000));
console.log("single price 250 ->", festiveDiscount.applyTo(250));
console.log("many prices ->", festiveDiscount.applyToMany([100, 200, 500]));

const clearanceDiscount = new DiscountCalculator(50);
console.log("same method, different instance state ->", clearanceDiscount.applyTo(1000));

// ---- OUTPUT ----
// single price 1000 -> 800
// single price 250 -> 200
// many prices -> [ 80, 160, 400 ]
// same method, different instance state -> 500

// ---- ANSWER ----
// Methods mix per-call arguments with per-instance fields, which is why the same
// call gives different results on different instances.
