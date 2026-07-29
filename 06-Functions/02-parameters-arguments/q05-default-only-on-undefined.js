/* =============================================================
   06-Functions / 02-parameters-arguments / Q05
   ============================================================= */

// ---- QUESTION ----
// Does a default parameter fire when you pass null, and how is that different
// from passing undefined?

// ---- BEKKHA (Bangla) ----
// Default parameter shudhu tokhoni fire kore jokhon argument undefined hoy.
// null pathale default fire kore NA -- null nijei ekta valid value, tai parameter
// er moddhe null-i thake.
// Common bug: API ba database theke asa field null hoy (missing mane null), tumi
// default likhecho kintu default kaj korche na, ar pore null.length ba
// null.toUpperCase() TypeError dey.
// Fix: nullish coalescing (??) use koro function er bhitore.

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

// ---- UTTOR (short answer) ----
// Default parameter shudhu undefined dekhe fire kore, null dekhle kore na.
// Null handle korte function er bhitore ?? (nullish coalescing) use koro.
