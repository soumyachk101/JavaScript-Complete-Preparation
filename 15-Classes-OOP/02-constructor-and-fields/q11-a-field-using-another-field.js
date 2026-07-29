/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q11
   ============================================================= */

// ---- QUESTION ----
// Can one instance field be built from a field declared above it?

// ---- EXPLANATION ----
// Yes, because fields are evaluated top to bottom and `this` already exists, so a
// later field can read an earlier one.
// Reading a field declared BELOW gives undefined, since it has not run yet.
// The trap is reordering the class body during a cleanup and silently breaking a
// dependency between two fields.

// ---- CODE ----
class ProfileCard {
  firstName = "Soumya";
  lastName = "Chakraborty";
  displayName = `${this.firstName} ${this.lastName}`;
  tooLateName = `${this.jobTitle}`;
  jobTitle = "Developer";
}

const profile = new ProfileCard();
console.log("display name built from fields above:", profile.displayName);
console.log("field that read a later field:", profile.tooLateName);
console.log("job title itself is fine:", profile.jobTitle);

// ---- OUTPUT ----
// display name built from fields above: Soumya Chakraborty
// field that read a later field: undefined
// job title itself is fine: Developer

// ---- ANSWER ----
// A field can use fields declared above it, but a field declared below is still
// undefined at that moment.
