/* =============================================================
   09-Objects / 02-methods-and-this / Q16
   ============================================================= */

// ---- QUESTION ----
// How does a setter work, and how many arguments can it take?

// ---- EXPLANATION ----
// A function written with the set keyword runs when you ASSIGN to a property.
// Writing obj.fullName = "A B" passes that string into the setter as an argument.
// A setter must take EXACTLY ONE parameter — more than that gives a SyntaxError.
// Setters are mostly used to break apart incoming data and store it into the real properties.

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
console.log("returned via getter =", contactCard.fullName);

// ---- OUTPUT ----
// firstName = Arjun
// lastName = Mehta
// returned via getter = Arjun Mehta

// ---- ANSWER ----
// A setter runs on assignment and takes exactly one parameter.
