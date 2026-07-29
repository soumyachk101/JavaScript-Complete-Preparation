/* =============================================================
   08-Strings / 05-split-join-templates / Q07
   ============================================================= */

// ---- QUESTION ----
// What extra items appear in the result when the split regex has a capture group?

// ---- BEKKHA (Bangla) ----
// Normal regex separator result-e thake na, hariye jay. Kintu regex-e
// capture group ( ) thakle separator-o array-te dhuke jay.
// Eta khub kaje lage jokhon operator-gulo dorkar, jemon calculator input.
// Trap: index count double hoye jay - even index value, odd index separator.

// ---- CODE ----
const formulaText = "12+7-3";
const withoutGroup = formulaText.split(/[+-]/);
const withGroup = formulaText.split(/([+-])/);

console.log("group chhara    :", JSON.stringify(withoutGroup));
console.log("group soho      :", JSON.stringify(withGroup));
console.log("shudhu number   :", JSON.stringify(withGroup.filter((_, index) => index % 2 === 0)));
console.log("shudhu operator :", JSON.stringify(withGroup.filter((_, index) => index % 2 === 1)));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Capture group thakle separator-gulo-o result array-te rakha hoy, majhkhane majhkhane.
