/* =============================================================
   09-Objects / 02-methods-and-this / Q11
   ============================================================= */

// ---- QUESTION ----
// How are call() and apply() different from bind()?

// ---- BEKKHA (Bangla) ----
// call ar apply function-take SATHE SATHE chalay, notun function dey na.
// bind ulto - chalay na, ekta notun function ferot dey.
// call-e argument gulo alada alada dite hoy, apply-te ekta array-te dite hoy.
// Mone rakhar trick: call = Comma, apply = Array.

// ---- CODE ----
function introduceUser(cityName, jobTitle) {
  return this.userName + " thake " + cityName + ", kaj " + jobTitle;
}

const firstPerson = { userName: "Soumya" };
const secondPerson = { userName: "Riya" };

console.log("call =", introduceUser.call(firstPerson, "Kolkata", "Developer"));
console.log("apply =", introduceUser.apply(secondPerson, ["Delhi", "Designer"]));

const boundIntro = introduceUser.bind(firstPerson, "Pune");
console.log("bind pore call =", boundIntro("Tester"));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// call/apply ekhoni chalay (comma vs array), bind sudhu notun function ferot dey.
