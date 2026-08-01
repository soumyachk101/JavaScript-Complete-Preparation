/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you make sure a stored value is always trimmed and lowercased, no
// matter how it was typed in?

// ---- EXPLANATION ----
// The setter is the single funnel every assignment passes through, so
// cleaning the value there guarantees the stored copy is always normalised.
// trim() removes stray leading/trailing whitespace and toLowerCase() removes
// case differences, so "  Soumya@Example.com " and "soumya@example.com" end
// up stored identically.
// The trap is normalising only in the constructor -> a later plain
// assignment through the field would store a messy value unless the setter
// itself also normalises.

// ---- CODE ----
class Account {
  #email;

  constructor(email) {
    this.email = email;
  }

  set email(value) {
    this.#email = value.trim().toLowerCase();
  }

  get email() {
    return this.#email;
  }
}

const account = new Account("  Soumya@Example.com  ");
console.log("normalised on construction:", JSON.stringify(account.email));

account.email = "NEW.Address@Test.COM";
console.log("normalised on later assignment:", account.email);

// ---- OUTPUT ----
// normalised on construction: "soumya@example.com"
// normalised on later assignment: new.address@test.com

// ---- ANSWER ----
// The setter trims and lowercases every incoming value, so the stored email
// is always in one consistent normalised form.
