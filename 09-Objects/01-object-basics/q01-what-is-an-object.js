/* =============================================================
   09-Objects / 01-object-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is an object in JavaScript, and how is it different from an array?

// ---- BEKKHA (Bangla) ----
// Object holo key-value pair-er collection. Array-te data-r position (index)
// diye access kori, object-e naam (key) diye access kori.
// Jokhon ekta jinis-er onek alada alada property thake (naam, boyosh, sohor),
// tokhon array-r index mone rakhar cheye object-er key onek bhalo.
// typeof object -> "object", ar object-er key gulo string hisebe thake.

// ---- CODE ----
const userProfile = {
  fullName: "Soumya Chakraborty",
  age: 21,
  city: "Kolkata",
};

console.log("puro object =", userProfile);
console.log("typeof userProfile =", typeof userProfile);
console.log("naam access =", userProfile.fullName);
console.log("koyta property ache =", Object.keys(userProfile).length);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Object = key-value pair-er collection; array index diye chole, object key diye chole.
