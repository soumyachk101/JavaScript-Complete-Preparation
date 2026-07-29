/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q08
   ============================================================= */

// ---- QUESTION ----
// What does the double bang `!!` operator do, and why do developers write
// `!!value` instead of `Boolean(value)`?

// ---- EXPLANATION ----
// `!` (not) converts a value to a boolean, then flips it.
// First `!` -> truthy becomes false, falsy becomes true.
// Second `!` -> flips it back, giving back the original truthiness.
// So `!!value` and `Boolean(value)` give the exact same result.
// `!!` is just shorter to write, there's no magic to it. Boolean() reads more clearly.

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

// ---- ANSWER ----
// !! means NOT applied twice -> it converts a value to a real boolean, same as Boolean().
// The result is the same, !! is just shorter; write Boolean() if you prefer readability.
