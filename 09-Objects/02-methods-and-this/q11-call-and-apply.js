/* =============================================================
   09-Objects / 02-methods-and-this / Q11
   ============================================================= */

// ---- QUESTION ----
// How are call() and apply() different from bind()?

// ---- EXPLANATION ----
// call and apply run the function IMMEDIATELY, they don't return a new function.
// bind is the opposite — it doesn't run it, it returns a new function.
// With call you pass arguments individually, with apply you pass them as an array.
// Memory trick: call = Comma, apply = Array.

// ---- CODE ----
function introduceUser(cityName, jobTitle) {
  return this.userName + " lives in " + cityName + ", works as " + jobTitle;
}

const firstPerson = { userName: "Soumya" };
const secondPerson = { userName: "Riya" };

console.log("call =", introduceUser.call(firstPerson, "Kolkata", "Developer"));
console.log("apply =", introduceUser.apply(secondPerson, ["Delhi", "Designer"]));

const boundIntro = introduceUser.bind(firstPerson, "Pune");
console.log("call after bind =", boundIntro("Tester"));

// ---- OUTPUT ----
// call = Soumya lives in Kolkata, works as Developer
// apply = Riya lives in Delhi, works as Designer
// call after bind = Soumya lives in Pune, works as Tester

// ---- ANSWER ----
// call/apply run immediately (comma vs array), bind only returns a new function.
