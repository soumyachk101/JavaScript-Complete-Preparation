/* =============================================================
   08-Strings / 02-search-methods / Q02
   ============================================================= */

// ---- QUESTION ----
// Why does includes() return false when only the letter casing is different?

// ---- BEKKHA (Bangla) ----
// includes() character-by-character exact compare kore, tai case matter kore.
// "Keyboard" ar "keyboard" JavaScript-er kachhe duita alada string.
// Trap: user input sob somoy same case-e ashe na, tai raw compare fail kore.
// Solution: duito side-e toLowerCase() lagiye tarpor compare korte hoy.

// ---- CODE ----
const productName = "Wireless Keyboard";

console.log("product ->", productName);
console.log("includes 'Keyboard' ->", productName.includes("Keyboard"));
console.log("includes 'keyboard' ->", productName.includes("keyboard"));
console.log("lowercased both ->", productName.toLowerCase().includes("keyboard"));

// ---- OUTPUT ----
// product -> Wireless Keyboard
// includes 'Keyboard' -> true
// includes 'keyboard' -> false
// lowercased both -> true

// ---- UTTOR (short answer) ----
// includes() case-sensitive; casing alada hole false, tai toLowerCase() diye normalize koro.
