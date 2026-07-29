/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you keep a bank balance readable but impossible to overwrite from outside?

// ---- EXPLANATION ----
// A #private field is only visible inside the class body, so outside code cannot
// read it or assign to it at all.
// Exposing it through a getter gives read access without write access, which is
// exactly the shape of a real balance.
// The trap is thinking a leading underscore protects anything -> _balance is a
// normal public property and anyone can set it to a million.

// ---- CODE ----
class SavingsAccount {
  #balanceInRupees;

  constructor(ownerName, openingBalance) {
    this.ownerName = ownerName;
    this.#balanceInRupees = openingBalance;
  }

  get balance() {
    return this.#balanceInRupees;
  }

  addInterest(ratePercent) {
    this.#balanceInRupees += (this.#balanceInRupees * ratePercent) / 100;
    return this.#balanceInRupees;
  }
}

const soumyaAccount = new SavingsAccount("Soumya", 10000);
console.log("owner:", soumyaAccount.ownerName);
console.log("balance read through the getter:", soumyaAccount.balance);

soumyaAccount.balance = 999999;
console.log("balance after trying to assign it:", soumyaAccount.balance);

console.log("balance after 5 percent interest:", soumyaAccount.addInterest(5));
console.log("private field visible in the key list?", Object.keys(soumyaAccount));

// ---- OUTPUT ----

// ---- ANSWER ----
// A #private field plus a getter gives the outside world read-only access, and a
// stray assignment to the getter simply does nothing.
