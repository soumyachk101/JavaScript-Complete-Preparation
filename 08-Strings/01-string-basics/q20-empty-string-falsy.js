/* =============================================================
   08-Strings / 01-string-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// Is an empty string truthy or falsy, and how does that affect checks like if (userInput)?

// ---- EXPLANATION ----
// An empty string "" is falsy, so it behaves like false inside an if.
// But " " — a string with just a space — is truthy, because it contains a character.
// "0" is also truthy, because it isn't empty — the number 0 and the string
// "0" are different things.
// The trap is that using || for a default treats "" as "missing", losing
// the user's intentional empty value; ?? doesn't help here either since ""
// is not null or undefined.

// ---- CODE ----
const emptyInput = "";
const spaceInput = " ";
const zeroTextInput = "0";

console.log('Boolean("") ->', Boolean(emptyInput));
console.log('Boolean(" ") ->', Boolean(spaceInput));
console.log('Boolean("0") ->', Boolean(zeroTextInput));

if (emptyInput) {
  console.log("entered the if for an empty string");
} else {
  console.log("did not enter the if for an empty string");
}

console.log('"" || "default" ->', emptyInput || "default");
console.log('"" ?? "default" ->', emptyInput ?? "default");
console.log('"" == false ->', emptyInput == false);
console.log('"" === false ->', emptyInput === false);

// ---- OUTPUT ----
// Boolean("") -> false
// Boolean(" ") -> true
// Boolean("0") -> true
// did not enter the if for an empty string
// "" || "default" -> default
// "" ?? "default" -> 
// "" == false -> true
// "" === false -> false

// ---- ANSWER ----
// "" is falsy, but " " and "0" are truthy; using || for a default can lose an intentional "".
