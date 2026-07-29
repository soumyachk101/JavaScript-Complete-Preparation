/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q13
   ============================================================= */

// ---- QUESTION ----
// Why is a string containing only spaces `"   "` truthy, and how should a form
// input be validated so that whitespace-only input is rejected?

// ---- BEKKHA (Bangla) ----
// String-er truthiness sudhu length dekhe, bhitorer character-er maane dekhe na.
// "   " er length 3, tai eta truthy - jodio user kichu-i lekheni.
// Ei karone if (userInput) space-only input pass kore dey -> validation bug.
// Thik upay: userInput.trim() kore tarpor truthiness check kora.
// trim() shuru ar sesher whitespace (space, tab, newline) sorie dey.

// ---- CODE ----
const spaceOnlyInput = "   ";
const realInput = "  Soumya  ";

console.log("spaceOnlyInput length =", spaceOnlyInput.length);
console.log("Boolean(spaceOnlyInput) =", Boolean(spaceOnlyInput));

if (spaceOnlyInput) {
  console.log("Bhul way -> valid mone korche, kintu asole faka");
}

const trimmedSpaceInput = spaceOnlyInput.trim();
console.log("trim korar por =", JSON.stringify(trimmedSpaceInput), "length =", trimmedSpaceInput.length);

if (trimmedSpaceInput) {
  console.log("Ei line ashbe na");
} else {
  console.log("Thik way -> trim korar por khali, input reject");
}

const trimmedRealInput = realInput.trim();
console.log("realInput trim korar por =", JSON.stringify(trimmedRealInput));
if (trimmedRealInput) {
  console.log("Thik way -> asol name paoa gelo:", trimmedRealInput);
}

// ---- OUTPUT ----
// spaceOnlyInput length = 3
// Boolean(spaceOnlyInput) = true
// Bhul way -> valid mone korche, kintu asole faka
// trim korar por = "" length = 0
// Thik way -> trim korar por khali, input reject
// realInput trim korar por = "Soumya"
// Thik way -> asol name paoa gelo: Soumya

// ---- UTTOR (short answer) ----
// "   " truthy, karon tar length 0 noy.
// Form check korte sob somoy value.trim() kore tarpor truthiness dekho.
