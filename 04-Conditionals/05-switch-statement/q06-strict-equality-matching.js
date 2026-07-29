/* =============================================================
   04-Conditionals / 05-switch-statement / Q06
   ============================================================= */

// ---- QUESTION ----
// Does switch use loose equality (==) or strict equality (===) when it compares
// the value with each case?

// ---- EXPLANATION ----
// A switch always uses strict equality (===), no type coercion happens at all.
// So the string "1" will never match a case of the number 1.
// Values coming from a prompt or an input field are strings -> this bug is very common.
// Fix: convert with Number(value), or write the case with a string value.

// ---- CODE ----
const inputValue = "1";
console.log("inputValue =", inputValue, "| typeof =", typeof inputValue);
console.log('"1" == 1 ->', inputValue == 1);
console.log('"1" === 1 ->', inputValue === 1);

switch (inputValue) {
  case 1:
    console.log("number case 1 matched");
    break;
  default:
    console.log("no match -> default ran (switch uses ===)");
}

const convertedValue = Number(inputValue);
console.log("convertedValue =", convertedValue, "| typeof =", typeof convertedValue);
switch (convertedValue) {
  case 1:
    console.log("after converting, number case 1 matched");
    break;
  default:
    console.log("still no match");
}

// ---- OUTPUT ----
// inputValue = 1 | typeof = string
// "1" == 1 -> true
// "1" === 1 -> false
// no match -> default ran (switch uses ===)
// convertedValue = 1 | typeof = number
// after converting, number case 1 matched

// ---- ANSWER ----
// A switch compares using ===, so "1" and 1 are different.
// Fix the type with Number() first, then run the switch.
