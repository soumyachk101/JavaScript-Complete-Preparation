/* =============================================================
   08-Strings / 01-string-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How does the + operator behave when one of the two operands is a string?

// ---- BEKKHA (Bangla) ----
// + operator-er duita kaj: addition ar concatenation.
// Jekono ek pashe string thakle onno pash-ke-o string banie jode dey.
// Left theke right evaluate hoy, tai order-e result bodlay.
// Trap holo: 1 + 2 + "3" dey "33", kintu "1" + 2 + 3 dey "123".

// ---- CODE ----
const firstName = "Soumya";
const lastName = "Chakraborty";

console.log("string + string ->", firstName + " " + lastName);
console.log("string + number ->", "Age: " + 21);
console.log("number + number + string ->", 1 + 2 + "3");
console.log("string + number + number ->", "1" + 2 + 3);
console.log("string + boolean ->", "value: " + true);
console.log("typeof result ->", typeof (1 + "2"));

// ---- OUTPUT ----
// string + string -> Soumya Chakraborty
// string + number -> Age: 21
// number + number + string -> 33
// string + number + number -> 123
// string + boolean -> value: true
// typeof result -> string

// ---- UTTOR (short answer) ----
// Ek pashe string hole + joda kore dey, ar left theke right evaluate hoy.
