/* =============================================================
   06-Functions / 04-scope-and-closure / Q19
   ============================================================= */

// ---- QUESTION ----
// How can a closure keep a bank account balance private so it can only be changed through deposit and withdraw functions?

// ---- BEKKHA (Bangla) ----
// accountBalance ke factory function er bhitor local rakhle baire theke keu direct set korte pare na.
// Shudhu deposit/withdraw/getBalance ei controlled function gulo return kori - eta i data privacy via closure.
// Ei bhabe validation (negative amount, insufficient funds) bypass kora impossible hoye jay.
// Common bug: return object e balance property hisebe rekhe dewa -> tokhon account.balance = 99999 kore fela jay.
// Mane: value ta property kore dio na, function er madhyome i dao.

// ---- CODE ----
function createBankAccount(ownerName, openingBalance) {
  let accountBalance = openingBalance;

  return {
    deposit: function (depositAmount) {
      if (depositAmount <= 0) {
        return "deposit must be positive";
      }
      accountBalance = accountBalance + depositAmount;
      return "deposited " + depositAmount + ", balance now " + accountBalance;
    },
    withdraw: function (withdrawAmount) {
      if (withdrawAmount > accountBalance) {
        return "insufficient funds, balance is " + accountBalance;
      }
      accountBalance = accountBalance - withdrawAmount;
      return "withdrew " + withdrawAmount + ", balance now " + accountBalance;
    },
    getBalance: function () {
      return accountBalance;
    },
    getOwner: function () {
      return ownerName;
    }
  };
}

const soumyaAccount = createBankAccount("Soumya", 1000);

console.log("owner ->", soumyaAccount.getOwner());
console.log("start balance ->", soumyaAccount.getBalance());
console.log(soumyaAccount.deposit(500));
console.log(soumyaAccount.withdraw(200));
console.log(soumyaAccount.withdraw(50000));
console.log(soumyaAccount.deposit(-100));

soumyaAccount.accountBalance = 999999;
console.log("outside tampering ignored, real balance ->", soumyaAccount.getBalance());

const rahulAccount = createBankAccount("Rahul", 50);
console.log("second account is separate ->", rahulAccount.getBalance());

// ---- OUTPUT ----
// owner -> Soumya
// start balance -> 1000
// deposited 500, balance now 1500
// withdrew 200, balance now 1300
// insufficient funds, balance is 1300
// deposit must be positive
// outside tampering ignored, real balance -> 1300
// second account is separate -> 50

// ---- UTTOR (short answer) ----
// Balance ke closure er bhitor local rakhle baire theke change kora jay na, shudhu deposit/withdraw diye i change hoy.
