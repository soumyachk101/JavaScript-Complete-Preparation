/* =============================================================
   08-Strings / 03-extract-and-slice / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you split an email address into its username part and domain part?

// ---- EXPLANATION ----
// Find the position of @ with indexOf("@"), then slice on both sides.
// slice(0, atPosition) gives the username, slice(atPosition + 1) gives the domain.
// Without the +1, the @ would end up included with the domain — this
// off-by-one mistake is common.
// If there's no @, indexOf returns -1, so it's good to validate that too.

// ---- CODE ----
const emailAddress = "soumya.dev@gmail.com";
const atPosition = emailAddress.indexOf("@");

console.log("@ position ->", atPosition);
console.log("username part ->", emailAddress.slice(0, atPosition));
console.log("domain part ->", emailAddress.slice(atPosition + 1));
console.log("without the +1 ->", emailAddress.slice(atPosition));

// ---- OUTPUT ----
// @ position -> 10
// username part -> soumya.dev
// domain part -> gmail.com
// without the +1 -> @gmail.com

// ---- ANSWER ----
// Find indexOf("@"), then use slice(0, at) and slice(at + 1).
