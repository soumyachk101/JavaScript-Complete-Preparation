/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q08
   ============================================================= */

// ---- QUESTION ----
// What does the double bang `!!` operator do, and why do developers write
// `!!value` instead of `Boolean(value)`?

// ---- BEKKHA (Bangla) ----
// ! (not) value-take boolean-e convert kore, tarpor ulte dey.
// Prothom ! -> truthy hole false, falsy hole true.
// Ditiyo ! -> abar ulte diye ashol truthiness fire ashe.
// Tai !!value ar Boolean(value) ek-i result dey.
// !! sudhu chhoto likha, kono magic nei. Boolean() beshi porar moto.

// ---- CODE ----
const userToken = "abc123";

console.log("userToken =", userToken);
console.log("!userToken =", !userToken);
console.log("!!userToken =", !!userToken);
console.log("Boolean(userToken) =", Boolean(userToken));

const emptyToken = "";
console.log("emptyToken =", JSON.stringify(emptyToken));
console.log("!emptyToken =", !emptyToken);
console.log("!!emptyToken =", !!emptyToken);

const testLabels = ["0", '"0"', "[]", "null", "NaN"];
const testValues = [0, "0", [], null, NaN];
for (let index = 0; index < testValues.length; index++) {
  const currentValue = testValues[index];
  console.log("value:", testLabels[index], "-> !! =", !!currentValue, "| Boolean() =", Boolean(currentValue));
}

// ---- OUTPUT ----
// userToken = abc123
// !userToken = false
// !!userToken = true
// Boolean(userToken) = true
// emptyToken = ""
// !emptyToken = true
// !!emptyToken = false
// value: 0 -> !! = false | Boolean() = false
// value: "0" -> !! = true | Boolean() = true
// value: [] -> !! = true | Boolean() = true
// value: null -> !! = false | Boolean() = false
// value: NaN -> !! = false | Boolean() = false

// ---- UTTOR (short answer) ----
// !! mane dui bar not -> value-ke ashol boolean banay, Boolean() er soman.
// Result ek-i, !! sudhu chhoto; readability chaile Boolean() likho.
