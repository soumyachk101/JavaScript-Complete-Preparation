/* =============================================================
   06-Functions / 02-parameters-arguments / Q05
   ============================================================= */

// ---- QUESTION ----
// Does a default parameter fire when you pass null, and how is that different
// from passing undefined?

// ---- EXPLANATION ----
// A default parameter only fires when the argument is undefined.
// Passing null does NOT trigger the default -- null is itself a valid value,
// so the parameter keeps holding null.
// Common bug: a field coming from an API or database is null (missing means
// null), you wrote a default but it doesn't work, and later null.length or
// null.toUpperCase() throws a TypeError.
// Fix: use nullish coalescing (??) inside the function.

// ---- CODE ----
function showNickName(nickName = "Guest") {
  console.log("nickName value:", nickName, "| type:", typeof nickName);
}

showNickName();            // no argument -> undefined -> default fires
showNickName(undefined);   // explicit undefined -> default fires
showNickName(null);        // null -> default does NOT fire
showNickName("Soumya");

// Realistic bug -> value coming from an API is null
const apiResponse = { userName: null };

function greetWrong(userName = "Guest") {
  try {
    return "Hello " + userName.toUpperCase();
  } catch (error) {
    return "Caught error: " + error.message;
  }
}

function greetRight(userName) {
  const safeName = userName ?? "Guest";
  return "Hello " + safeName.toUpperCase();
}

console.log("WRONG ->", greetWrong(apiResponse.userName));
console.log("RIGHT ->", greetRight(apiResponse.userName));

// ---- OUTPUT ----
// nickName value: Guest | type: string
// nickName value: Guest | type: string
// nickName value: null | type: object
// nickName value: Soumya | type: string
// WRONG -> Caught error: Cannot read properties of null (reading 'toUpperCase')
// RIGHT -> Hello GUEST

// ---- ANSWER ----
// A default parameter fires only for undefined, not for null.
// To handle null, use ?? (nullish coalescing) inside the function.
