/* =============================================================
   08-Strings / 08-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts a snake_case identifier into camelCase,
// for example "first_user_name" becomes "firstUserName".

// ---- EXPLANATION ----
// Split by underscore. Keep the first part as-is (lowercase), and
// uppercase the first letter of every other part.
// Finally, join("") them together.
// Trap: capitalizing every part would give "FirstUserName" — that's
// PascalCase, not camelCase. The first word must stay lowercase.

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
// Test 1: firstUserName
// Test 2: backgroundColor
// Test 3 (single word): total
// Test 4 (double underscore): apiKey

// ---- ANSWER ----
// Split on "_", keep the first word lowercase, capitalize the first letter of the rest, then join them.
