/* =============================================================
   04-Conditionals / 06-logical-operators / Q13
   ============================================================= */

// ---- QUESTION ----
// Why does `!userScore > 50` mean something completely different from
// `!(userScore > 50)`?

// ---- BEKKHA (Bangla) ----
// ! er precedence comparison operator (> < === ) theke onek beshi.
// Tai !userScore > 50 age !userScore kore, tarpor sei boolean-ke 50 er sathe compare kore.
// false > 50 -> false ke 0 dhora hoy -> uttor prai somoy-i false.
// Puro comparison-ke ulto korte chaile bracket dite-i hobe: !(a > b).

// ---- CODE ----
const userScore = 30;
console.log("userScore =", userScore);

console.log("!userScore        =", !userScore);
console.log("!userScore > 50   =", !userScore > 50, "<- bhul mane");
console.log("!(userScore > 50) =", !(userScore > 50), "<- thik mane");

const userRole = "guest";
console.log("userRole =", userRole);
console.log("!userRole === 'admin'   =", !userRole === "admin", "<- bhul mane");
console.log("!(userRole === 'admin') =", !(userRole === "admin"), "<- thik mane");
console.log("userRole !== 'admin'    =", userRole !== "admin", "<- shobcheye porishkar");

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// ! age cholé, comparison pore. Puro comparison ulto korte !(...) bracket lagbe.
// Equality-r khetre !== likhai shobcheye porishkar.
