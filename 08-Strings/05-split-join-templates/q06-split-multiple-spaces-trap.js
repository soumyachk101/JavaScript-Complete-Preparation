/* =============================================================
   08-Strings / 05-split-join-templates / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does splitting text that has double spaces on " " produce empty strings?

// ---- BEKKHA (Bangla) ----
// Pashapashi duito space mane duita cut - majhkhane kichhu nei, tai
// empty string "" element hisebe dhuke jay. Eta classic trap, karon
// word count hothat beshi dekhay. Fix holo regex /\s+/ diye split kora,
// ja ek ba tar beshi whitespace-ke ekta separator dhore.

// ---- CODE ----
const messyLine = "alpha   beta  gamma";
const naiveWords = messyLine.split(" ");
const fixedWords = messyLine.split(/\s+/);

console.log("naive split     :", JSON.stringify(naiveWords));
console.log("naive length    :", naiveWords.length);
console.log("regex split     :", JSON.stringify(fixedWords));
console.log("regex length    :", fixedWords.length);
console.log("koyta empty item:", naiveWords.filter((word) => word === "").length);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Ekadhik space pashapashi thakle "" element ase; /\s+/ diye split korle problem shesh.
