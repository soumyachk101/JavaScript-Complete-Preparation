/* =============================================================
   08-Strings / 02-search-methods / Q03
   ============================================================= */

// ---- QUESTION ----
// What does the second argument (fromIndex) of includes() do?

// ---- BEKKHA (Bangla) ----
// includes(search, fromIndex) mane oi index theke shuru kore khoja hobe.
// Age-r ongsho purota ignore hoy, tai age-r match ta ganona hoy na.
// Trap: fromIndex string-er length theke boro hole always false ashe.
// Eta useful jokhon tumi first match-er por-er ongshe abar khujte chao.

// ---- CODE ----
const repeatedText = "cat dog cat bird";

console.log("text ->", repeatedText);
console.log("from 0 ->", repeatedText.includes("cat", 0));
console.log("from 1 ->", repeatedText.includes("cat", 1));
console.log("from 9 ->", repeatedText.includes("cat", 9));
console.log("from 100 ->", repeatedText.includes("cat", 100));

// ---- OUTPUT ----
// text -> cat dog cat bird
// from 0 -> true
// from 1 -> true
// from 9 -> false
// from 100 -> false

// ---- UTTOR (short answer) ----
// fromIndex theke search shuru hoy; tar age-r match dhora pore na.
