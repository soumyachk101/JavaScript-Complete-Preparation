/* =============================================================
   04-Conditionals / 01-if-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How does JavaScript compare two strings in an `if` condition, and why do
// "Admin" and "admin" fail to match?

// ---- BEKKHA (Bangla) ----
// String comparison case-sensitive - boro hater A ar choto hater a alada character.
// Tai "Admin" === "admin" false, jodio manush-er chokhe ek i sobdo.
// Solution: dui pashe toLowerCase() (ba toUpperCase()) kore tarpor compare koro.
// Aro ekta common bug: user input-er age-pichhe extra space thake.
// trim() diye space kete tarpor compare korle match milé.

// ---- CODE ----
const inputRole = "Admin";
const requiredRole = "admin";

console.log("inputRole === requiredRole ->", inputRole === requiredRole);

if (inputRole === requiredRole) {
  console.log("Ei line chhapbe na, case alada");
}

if (inputRole.toLowerCase() === requiredRole) {
  console.log("toLowerCase() kore compare -> case-insensitive match");
}

const cityName = "  Kolkata  ";
console.log("Raw compare ->", cityName === "Kolkata");
console.log("trim() korar por ->", cityName.trim() === "Kolkata");

if (cityName.trim() === "Kolkata") {
  console.log("Extra space trim korar por match holo");
}

// ---- OUTPUT ----
// inputRole === requiredRole -> false
// toLowerCase() kore compare -> case-insensitive match
// Raw compare -> false
// trim() korar por -> true
// Extra space trim korar por match holo

// ---- UTTOR (short answer) ----
// String compare case-sensitive, tai "Admin" ar "admin" milé na.
// User input compare korar age toLowerCase() ar trim() kore nao.
