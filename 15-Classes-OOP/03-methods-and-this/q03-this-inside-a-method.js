/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q03
   ============================================================= */

// ---- QUESTION ----
// What does `this` refer to inside a class method?

// ---- EXPLANATION ----
// `this` is decided by the call, not by where the method was written: it is
// whatever object sits to the left of the dot at call time.
// One shared function therefore reads different data depending on which instance
// calls it.
// The trap is reading `this` as "the class" -> it is the instance, and the class
// itself only appears as `this` inside static methods.

// ---- CODE ----
class WalletAccount {
  constructor(ownerName, balanceInRupees) {
    this.ownerName = ownerName;
    this.balanceInRupees = balanceInRupees;
  }

  describe() {
    return `${this.ownerName} has ${this.balanceInRupees}`;
  }
}

const soumyaWallet = new WalletAccount("Soumya", 500);
const riyaWallet = new WalletAccount("Riya", 1200);

console.log(soumyaWallet.describe());
console.log(riyaWallet.describe());

const describeFunction = WalletAccount.prototype.describe;
console.log("same function, borrowed by a plain object:", describeFunction.call({ ownerName: "Guest", balanceInRupees: 0 }));

// ---- OUTPUT ----
// Soumya has 500
// Riya has 1200
// same function, borrowed by a plain object: Guest has 0

// ---- ANSWER ----
// `this` is the object the method was called on, which is why one shared method
// can serve every instance.
