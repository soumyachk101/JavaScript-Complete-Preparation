/* =============================================================
   04-Conditionals / 01-if-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// Should you write `if (isLoggedIn)` or `if (isLoggedIn === true)`, and
// when does the difference between the two actually matter?

// ---- EXPLANATION ----
// If the value is actually a boolean, both do the same thing - direct is clearer.
// But if the value isn't a boolean, the difference becomes big.
// "yes" is truthy, so `if ("yes")` runs; but `"yes" === true` is false because the types differ.
// Writing `=== true` throws away your truthy check, which is almost always a bug.
// Check with `Boolean(value)` to see with your own eyes which is truthy and which is actually true.

// ---- CODE ----
const isLoggedIn = true;
const hasPremium = "yes";

if (isLoggedIn) {
  console.log("Using the boolean directly -> this is the best way");
}

if (isLoggedIn === true) {
  console.log("=== true also works, but it's extra writing");
}

if (hasPremium) {
  console.log("hasPremium is truthy -> block ran");
}

if (hasPremium === true) {
  console.log("This line won't print, the string 'yes' is not true");
}

console.log("hasPremium === true ->", hasPremium === true);
console.log("Boolean(hasPremium) ->", Boolean(hasPremium));

// ---- OUTPUT ----
// Using the boolean directly -> this is the best way
// === true also works, but it's extra writing
// hasPremium is truthy -> block ran
// hasPremium === true -> false
// Boolean(hasPremium) -> true

// ---- ANSWER ----
// If it's a boolean, just write if (isLoggedIn), === true isn't needed.
// On a non-boolean value, === true breaks the truthy check.
