/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q09
   ============================================================= */

// ---- QUESTION ----
// Why does a return statement with the returned value on the NEXT line give back
// undefined?

// ---- EXPLANATION ----
// ASI (Automatic Semicolon Insertion) has one tricky rule: if the line ends
// right AFTER return, JavaScript immediately inserts a semicolon there.
// So `return` and the object below it don't get read together -- the
// function returns undefined. Fix: keep the opening brace on the SAME
// line as return.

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

// ---- ANSWER ----
// Breaking the line right after return makes ASI insert a semicolon there,
// so you get undefined -- the brace must be on the same line.
