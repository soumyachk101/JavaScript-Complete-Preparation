/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q13
   ============================================================= */

// ---- QUESTION ----
// If an `if` has no braces, how many statements does it actually control, and
// why can indentation lie about the real block structure?

// ---- BEKKHA (Bangla) ----
// Brace na dile if sudhu tar por-er EKTA statement control kore.
// Baki indented line gulo asole if-er baire, tara sob somoy cholé.
// Chokhe mone hoy duita line if-er bhitore, kintu JS-er kache seta noy.
// Ei bug production-e onek boro problem toiri kore (Apple-er goto fail bug).
// Somadhan: sob somoy { } dao, tokhon indentation ar reality ek hoy.

// ---- CODE ----
const isAdmin = false;
console.log("isAdmin =", isAdmin);

console.log("--- Brace chhara (indentation misleading) ---");
if (isAdmin)
  console.log("Line 1: sudhu ei line if-er bhitore");
  console.log("Line 2: dekhte bhitore, asole baire -> sob somoy cholé");

console.log("--- Brace diye (indentation ar reality ek) ---");
if (isAdmin) {
  console.log("Line 1: if-er bhitore");
  console.log("Line 2: if-er bhitore");
}
console.log("isAdmin false chilo tai brace-wala block puro skip holo");

// ---- OUTPUT ----
// isAdmin = false
// --- Brace chhara (indentation misleading) ---
// Line 2: dekhte bhitore, asole baire -> sob somoy cholé
// --- Brace diye (indentation ar reality ek) ---
// isAdmin false chilo tai brace-wala block puro skip holo

// ---- UTTOR (short answer) ----
// Brace chhara if sudhu por-er ekta statement control kore, baki gulo baire.
// JS indentation pore na, tai sob somoy { } diye block spasto kore lekho.
