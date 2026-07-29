/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q09
   ============================================================= */

// ---- QUESTION ----
// Why does a return statement with the returned value on the NEXT line give back
// undefined?

// ---- BEKKHA (Bangla) ----
// ASI (Automatic Semicolon Insertion) er ekta kothin niyom: return-er PORE
// jodi line sesh hoye jay, JavaScript sathe sathe semicolon boshiye dey.
// Tai `return` ar niche-r object ek sathe pore na -- function undefined ferot dey.
// Somadhan: return-er sathe SAME line-e opening brace rakho.

// ---- CODE ----
function getBrokenUserProfile() {
  return
  { userName: "Soumya" };
}

function getWorkingUserProfile() {
  return {
    userName: "Soumya",
  };
}

console.log("Broken version returns:", getBrokenUserProfile());
console.log("Working version returns:", getWorkingUserProfile());

// ---- OUTPUT ----
// Broken version returns: undefined
// Working version returns: { userName: 'Soumya' }

// ---- UTTOR (short answer) ----
// return-er por line bhangle ASI semicolon dhukiye dey, tai undefined ase --
// brace same line-e rakhte hobe.
