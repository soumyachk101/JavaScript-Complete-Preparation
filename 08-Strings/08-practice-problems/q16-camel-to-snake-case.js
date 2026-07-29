/* =============================================================
   08-Strings / 08-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts a camelCase identifier into snake_case,
// for example "firstUserName" becomes "first_user_name".

// ---- BEKKHA (Bangla) ----
// Protita character ghure dekho ota uppercase letter kina. Uppercase hole
// tar age ekta underscore boshao ar letter-take lowercase koro.
// Loop diye korle beginner-der jonno regex-er cheye onek clear hoy.
// Trap: prothom character uppercase hole (PascalCase) shurute extra
// underscore chole ashte pare - tai index 0 alada bhabe handle korchi.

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
// placeholder

// ---- UTTOR (short answer) ----
// Uppercase letter pele tar age "_" boshiye letter-take lowercase koro;
// index 0 chhar dao jate shurute underscore na ashe.
