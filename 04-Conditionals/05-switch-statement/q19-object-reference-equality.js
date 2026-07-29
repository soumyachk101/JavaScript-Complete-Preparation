/* =============================================================
   04-Conditionals / 05-switch-statement / Q19
   ============================================================= */

// ---- QUESTION ----
// When you switch on an object, does it compare the contents of the object or
// the reference?

// ---- BEKKHA (Bangla) ----
// Object === object mane reference comparison, bhitorer data mile ki na dekhe na.
// Tai duita alada object-e ek-i property thakleo tara match kore na.
// Ek-i reference (same variable) hole tobei case match korbe.
// Practically object-er upor switch na kore tar kono property-r upor switch koro.

// ---- CODE ----
const activeUser = { userName: "rina" };
const clonedUser = { userName: "rina" };
console.log("activeUser === clonedUser ->", activeUser === clonedUser);

switch (clonedUser) {
  case activeUser:
    console.log("clonedUser match korlo (hobe na)");
    break;
  default:
    console.log("clonedUser match koreni -> alada reference");
}

switch (activeUser) {
  case activeUser:
    console.log("ek-i reference, tai activeUser match korlo");
    break;
  default:
    console.log("match koreni");
}

// Practical way: property-r upor switch koro
switch (clonedUser.userName) {
  case "rina":
    console.log("property diye switch -> userName rina match korlo");
    break;
  default:
    console.log("userName match koreni");
}

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Object-e switch reference milay, content noy -> same data holeo match hoy na.
// Object-er kono property (string / number) niye switch koro.
