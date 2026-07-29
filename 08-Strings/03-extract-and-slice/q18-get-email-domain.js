/* =============================================================
   08-Strings / 03-extract-and-slice / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you split an email address into its username part and domain part?

// ---- BEKKHA (Bangla) ----
// indexOf("@") diye @ er position ber koro, tarpor slice diye dui dike bhag.
// slice(0, atPosition) dey username, slice(atPosition + 1) dey domain.
// +1 na dile domain-er sathe @ o chole ashbe - ei off-by-one common bhul.
// @ na thakle indexOf -1 dey, tai valid check kora bhalo.

// ---- CODE ----
const emailAddress = "soumya.dev@gmail.com";
const atPosition = emailAddress.indexOf("@");

console.log("@ position ->", atPosition);
console.log("username part ->", emailAddress.slice(0, atPosition));
console.log("domain part ->", emailAddress.slice(atPosition + 1));
console.log("+1 na dile ->", emailAddress.slice(atPosition));

// ---- OUTPUT ----
// @ position -> 10
// username part -> soumya.dev
// domain part -> gmail.com
// +1 na dile -> @gmail.com

// ---- UTTOR (short answer) ----
// indexOf("@") ber koro, tarpor slice(0, at) ar slice(at + 1).
