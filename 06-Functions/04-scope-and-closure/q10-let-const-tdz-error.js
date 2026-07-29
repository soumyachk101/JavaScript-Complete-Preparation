/* =============================================================
   06-Functions / 04-scope-and-closure / Q10
   ============================================================= */

// ---- QUESTION ----
// What error do you get when you read a let or const variable before its declaration line, and why?

// ---- BEKKHA (Bangla) ----
// let ar const o hoist hoy, kintu tader value initialize hoy na - tara Temporal Dead Zone (TDZ) te thake.
// TDZ er bhitor read korle ReferenceError: Cannot access 'name' before initialization ashe.
// Ei message ta "is not defined" theke alada - mane variable ache kintu ekhono ready noy.
// Common bug: file er upore ekta function call kore fela, ja niche declare kora const config use kore -> TDZ crash.
// Eta asole helpful - var er undefined er cheye TDZ error taratari bug dhore dey.

// ---- CODE ----
try {
  console.log(userEmail);
} catch (error) {
  console.log("let TDZ error name ->", error.name);
  console.log("let TDZ error message ->", error.message);
}

let userEmail = "soumya@example.com";
console.log("after declaration, userEmail ->", userEmail);

try {
  console.log(maxRetryCount);
} catch (error) {
  console.log("const TDZ error message ->", error.message);
}

const maxRetryCount = 3;
console.log("after declaration, maxRetryCount ->", maxRetryCount);

try {
  console.log(neverDeclaredValue);
} catch (error) {
  console.log("never declared message ->", error.message);
}

// ---- OUTPUT ----
// let TDZ error name -> ReferenceError
// let TDZ error message -> Cannot access 'userEmail' before initialization
// after declaration, userEmail -> soumya@example.com
// const TDZ error message -> Cannot access 'maxRetryCount' before initialization
// after declaration, maxRetryCount -> 3
// never declared message -> neverDeclaredValue is not defined

// ---- UTTOR (short answer) ----
// let/const declaration line er age TDZ e thake, tai "Cannot access before initialization" ReferenceError ashe.
// Kokhono declare i na korle "is not defined" ashe.
