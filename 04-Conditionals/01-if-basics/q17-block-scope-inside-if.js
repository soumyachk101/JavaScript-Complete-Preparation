/* =============================================================
   04-Conditionals / 01-if-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// If you declare a variable with `let` inside an `if` block, can you read it
// after the block ends? Demonstrate the error using try/catch.

// ---- BEKKHA (Bangla) ----
// let ar const block-scoped - jei curly brace-er bhitore declare, sudhu
// sei brace-er bhitore-i tara bache.
// if block ses hole variable ta ar nei, baire use korle ReferenceError.
// ReferenceError ekta RUNTIME error, tai try/catch diye dhora jay.
// Solution: variable-ta if-er baire declare koro, bhitore sudhu value boshao.
// (var alada bebohar kore - se block scope mane na - kintu var ekhon eriye chola)

// ---- CODE ----
const isLoggedIn = true;

if (isLoggedIn) {
  let sessionToken = "abc123";
  console.log("Block-er bhitore sessionToken =", sessionToken);
}

try {
  console.log(sessionToken);
} catch (error) {
  console.log("Baire use korte gele error:", error.name);
  console.log("Message:", error.message);
}

let welcomeMessage = "";
if (isLoggedIn) {
  welcomeMessage = "Swagatam";
}
console.log("Baire declare korle baire-o pawa jay:", welcomeMessage);

// ---- OUTPUT ----
// Block-er bhitore sessionToken = abc123
// Baire use korte gele error: ReferenceError
// Message: sessionToken is not defined
// Baire declare korle baire-o pawa jay: Swagatam

// ---- UTTOR (short answer) ----
// if block-er bhitore let diye declare kora variable baire dekha jay na.
// Baire lagle baire declare koro, bhitore sudhu value assign koro.
