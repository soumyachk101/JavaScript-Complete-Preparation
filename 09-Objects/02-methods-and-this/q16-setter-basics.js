/* =============================================================
   09-Objects / 02-methods-and-this / Q16
   ============================================================= */

// ---- QUESTION ----
// How does a setter work, and how many arguments can it take?

// ---- BEKKHA (Bangla) ----
// set keyword diye lekha function tokhon chole jokhon tumi property-te ASSIGN koro.
// obj.fullName = "A B" likhle setter-er bhitor sei string argument hisebe jay.
// Setter-e thik EKTA parameter thakte hobe, beshi dile SyntaxError.
// Setter mostly bhange-chure data-take real property-te bhorar kaje lage.

// ---- CODE ----
const contactCard = {
  firstName: "",
  lastName: "",
  set fullName(incomingName) {
    const nameParts = incomingName.split(" ");
    this.firstName = nameParts[0];
    this.lastName = nameParts[1] ?? "";
  },
  get fullName() {
    return (this.firstName + " " + this.lastName).trim();
  },
};

contactCard.fullName = "Arjun Mehta";
console.log("firstName =", contactCard.firstName);
console.log("lastName =", contactCard.lastName);
console.log("getter diye ferot =", contactCard.fullName);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Setter assign korar somoy chole ar thik ekta parameter ney.
