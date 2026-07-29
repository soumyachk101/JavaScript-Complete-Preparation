/* =============================================================
   08-Strings / 08-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts a camelCase identifier into snake_case,
// for example "firstUserName" becomes "first_user_name".

// ---- EXPLANATION ----
// Go through each character and check if it's an uppercase letter. If it
// is, place an underscore before it and lowercase the letter.
// Doing this with a loop is much clearer for beginners than a regex.
// Trap: if the first character is uppercase (PascalCase), an extra
// underscore could end up at the start — so index 0 is handled separately.

// ---- CODE ----
function camelToSnakeCase(camelCaseText) {
  let snakeCaseText = "";

  for (let index = 0; index < camelCaseText.length; index++) {
    const currentCharacter = camelCaseText[index];
    const isUpperCase = currentCharacter === currentCharacter.toUpperCase() &&
      currentCharacter !== currentCharacter.toLowerCase();

    if (isUpperCase && index > 0) {
      snakeCaseText = snakeCaseText + "_" + currentCharacter.toLowerCase();
    } else {
      snakeCaseText = snakeCaseText + currentCharacter.toLowerCase();
    }
  }
  return snakeCaseText;
}

console.log("Test 1:", camelToSnakeCase("firstUserName"));
console.log("Test 2:", camelToSnakeCase("backgroundColor"));
console.log("Test 3 (PascalCase):", camelToSnakeCase("UserProfileCard"));
console.log("Test 4 (no capitals):", camelToSnakeCase("total"));

// ---- OUTPUT ----
// Test 1: first_user_name
// Test 2: background_color
// Test 3 (PascalCase): user_profile_card
// Test 4 (no capitals): total

// ---- ANSWER ----
// When you hit an uppercase letter, place a "_" before it and lowercase the letter; skip index 0 to avoid a leading underscore.
