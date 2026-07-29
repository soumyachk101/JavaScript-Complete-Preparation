/* =============================================================
   12-ES6-Features / 06-modules / Q04
   ============================================================= */

// ---- QUESTION ----
// Can one module have a default export and named exports at the same time?

// ---- EXPLANATION ----
// Yes. A module may export one default plus any number of named values, and
// the static import syntax combines them: "import greet, { lang } from '...'".
// This is common for a library whose main entry point is one function with a
// few extra constants or helpers hanging off it.
// Trap: the default comes first and without braces; wrapping it in braces
// imports a named export literally called "default" instead.

// ---- CODE ----
// Static form:
//   import greetPerson, { defaultGreetingLanguage } from "./greeter.mjs";

(async function main() {
  const greeterModule = await import("./greeter.mjs");

  const greetPerson = greeterModule.default;
  const defaultGreetingLanguage = greeterModule.defaultGreetingLanguage;

  console.log("named export ->", defaultGreetingLanguage);
  console.log("default export ->", greetPerson("Meera"));

  // One destructuring statement can pull both out at once.
  const { default: greetAgain, defaultGreetingLanguage: language } =
    await import("./greeter.mjs");
  console.log("both at once ->", greetAgain("Dev"), "in", language);
})();

// ---- OUTPUT ----
// named export -> english
// default export -> Hello, Meera!
// both at once -> Hello, Dev! in english

// ---- ANSWER ----
// Yes - a module can export one default plus many named values, and a single
// import statement can take the default and the named ones together.
