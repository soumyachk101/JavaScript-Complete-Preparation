/* =============================================================
   09-Objects / 01-object-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the real difference between dot notation and bracket notation?

// ---- BEKKHA (Bangla) ----
// Dot notation-e naam-ta LITERAL, bracket notation-e naam-ta EXPRESSION.
// Tai obj.field mane "field" naam-er key, kintu obj[field] mane field variable-er
// value-ta key hisebe use hocche. Eta shob cheye boro trap notun der jonno.
// Ar invalid identifier (space, dash) wala key sudhu bracket diye-i pawa jay.

// ---- CODE ----
const settingsMap = {
  theme: "dark",
  field: "eta literal field key",
};

const field = "theme";

console.log("settingsMap.field  ->", settingsMap.field);
console.log("settingsMap[field] ->", settingsMap[field]);
console.log("duita ek jinis? ->", settingsMap.field === settingsMap[field]);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Dot key-take literal dhore, bracket expression evaluate kore key banay.
