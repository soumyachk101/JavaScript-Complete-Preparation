/* =============================================================
   08-Strings / 01-string-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// Is an empty string truthy or falsy, and how does that affect checks like if (userInput)?

// ---- BEKKHA (Bangla) ----
// Empty string "" falsy, tai if-er bhitore false-er moto behave kore.
// Kintu " " mane ekta space wala string truthy, karon tate character ache.
// "0" o truthy, karon eta khali noy - number 0 ar string "0" alada.
// Trap holo: || diye default dile "" ke "missing" dhore niye user-er
// intentional empty value hariye jay; ekhane ?? kaj kore na karon ""
// null ba undefined noy.

// ---- CODE ----
const emptyInput = "";
const spaceInput = " ";
const zeroTextInput = "0";

console.log('Boolean("") ->', Boolean(emptyInput));
console.log('Boolean(" ") ->', Boolean(spaceInput));
console.log('Boolean("0") ->', Boolean(zeroTextInput));

if (emptyInput) {
  console.log("empty string if-e dhukse");
} else {
  console.log("empty string if-e dhoke ni");
}

console.log('"" || "default" ->', emptyInput || "default");
console.log('"" ?? "default" ->', emptyInput ?? "default");
console.log('"" == false ->', emptyInput == false);
console.log('"" === false ->', emptyInput === false);

// ---- OUTPUT ----
// Boolean("") -> false
// Boolean(" ") -> true
// Boolean("0") -> true
// empty string if-e dhoke ni
// "" || "default" -> default
// "" ?? "default" -> 
// "" == false -> true
// "" === false -> false

// ---- UTTOR (short answer) ----
// "" falsy, kintu " " ar "0" truthy; || diye default dile "" hariye jete pare.
