/* =============================================================
   08-Strings / 08-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts a snake_case identifier into camelCase,
// for example "first_user_name" becomes "firstUserName".

// ---- BEKKHA (Bangla) ----
// Underscore diye split koro. Prothom part-ke jemon ache temon rakho
// (lowercase), ar baki protita part-er prothom letter capital koro.
// Sesh-e join("") diye jora lagao.
// Trap: sob part capital korle "FirstUserName" hoye jabe - seta PascalCase,
// camelCase noy. Prothom word chhote thakte hobe.

// ---- CODE ----
function snakeToCamelCase(snakeCaseText) {
  const partList = snakeCaseText.split("_");
  let camelCaseText = partList[0];

  for (let index = 1; index < partList.length; index++) {
    const currentPart = partList[index];
    if (currentPart === "") {
      continue;
    }
    camelCaseText = camelCaseText + currentPart[0].toUpperCase() + currentPart.slice(1);
  }
  return camelCaseText;
}

console.log("Test 1:", snakeToCamelCase("first_user_name"));
console.log("Test 2:", snakeToCamelCase("background_color"));
console.log("Test 3 (single word):", snakeToCamelCase("total"));
console.log("Test 4 (double underscore):", snakeToCamelCase("api__key"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// "_" diye split koro, prothom word chhoto rakho ar baki word-er prothom
// letter capital kore join koro.
