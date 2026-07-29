/* =============================================================
   09-Objects / 01-object-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What are the syntax rules of an object literal, and when must a key be quoted?

// ---- BEKKHA (Bangla) ----
// Object literal likhi {} er bhitore "key: value" ar prottek pair-er por comma.
// Key jodi valid identifier hoy (space nei, dash nei, digit diye shuru noy) tahole
// quote lagbe na. Kintu "publisher name" er moto key-te space ache, tai quote lagbei.
// Sesh pair-er por trailing comma dile error hoy na, eta legal.

// ---- CODE ----
const bookDetails = {
  title: "You Don't Know JS",
  totalPages: 278,
  "publisher name": "O'Reilly",
  isAvailable: true,
};

console.log("normal key =", bookDetails.title);
console.log("quoted key =", bookDetails["publisher name"]);
console.log("puro book =", bookDetails);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// {key: value} pair, comma diye alada; space ba special char thakle key quote korte hobe.
