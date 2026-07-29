/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q14
   ============================================================= */

// ---- QUESTION ----
// Why is the constructor a good place to clean up messy input?

// ---- EXPLANATION ----
// If every instance normalises its input once, the rest of the code can trust the
// stored values and stop repeating trim and toLowerCase everywhere.
// The object is then always in a valid, predictable shape.
// The trap is normalising in ten different call sites instead -> one of them will
// eventually be forgotten.

// ---- CODE ----
class UserAccount {
  constructor(emailAddress, displayName) {
    this.emailAddress = String(emailAddress).trim().toLowerCase();
    this.displayName = String(displayName).trim();
  }
}

const messyAccount = new UserAccount("  SOUMYA@Example.COM  ", "  Soumya  ");
console.log("cleaned email:", messyAccount.emailAddress);
console.log("cleaned display name:", `[${messyAccount.displayName}]`);

const anotherAccount = new UserAccount("SOUMYA@example.com", "Soumya");
console.log("two messy inputs now match:", messyAccount.emailAddress === anotherAccount.emailAddress);

// ---- OUTPUT ----
// cleaned email: soumya@example.com
// cleaned display name: [Soumya]
// two messy inputs now match: true

// ---- ANSWER ----
// Normalising once in the constructor means every instance is already clean and
// comparisons stop failing on stray spaces or case.
