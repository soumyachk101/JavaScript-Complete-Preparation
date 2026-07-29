/* =============================================================
   08-Strings / 01-string-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How does the + operator behave when one of the two operands is a string?

// ---- EXPLANATION ----
// The + operator has two jobs: addition and concatenation.
// If either side is a string, the other side is converted to a string too
// and joined. Evaluation happens left to right, so the order changes the result.
// The trap is that 1 + 2 + "3" gives "33", but "1" + 2 + 3 gives "123".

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

// ---- ANSWER ----
// If either side is a string, + concatenates; evaluation happens left to right.
