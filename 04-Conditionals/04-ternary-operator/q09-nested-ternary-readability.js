/* =============================================================
   04-Conditionals / 04-ternary-operator / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens to readability when you nest a ternary inside the TRUE branch of
// another ternary, and how can you make it clearer?

// ---- BEKKHA (Bangla) ----
// True branch-er bhitore ternary boshale nesting toiri hoy, ja porte kothin.
// Result thik-i ashe, kintu manush pore bujhte pare na kon branch kothay.
// Solution: bracket dao, ba if / else e bhenge felo.
// Rule of thumb: dui-tar beshi nesting hole if / else e jao.

// ---- CODE ----
const isLoggedIn = true;
const userRole = "admin";

// Hard to read version
const dashboardHard = isLoggedIn ? (userRole === "admin" ? "admin panel" : "user panel") : "login page";
console.log("nested ternary ->", dashboardHard);

// Clear version with if / else
let dashboardClear;
if (!isLoggedIn) {
  dashboardClear = "login page";
} else if (userRole === "admin") {
  dashboardClear = "admin panel";
} else {
  dashboardClear = "user panel";
}
console.log("if / else      ->", dashboardClear);
console.log("same result?", dashboardHard === dashboardClear);

// ---- OUTPUT ----
// nested ternary -> admin panel
// if / else      -> admin panel
// same result? true

// ---- UTTOR (short answer) ----
// Nested ternary kaj kore kintu porte kothin hoye jay.
// Bracket dao othoba if / else e bhenge lekho.
