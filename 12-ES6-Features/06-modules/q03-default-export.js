/* =============================================================
   12-ES6-Features / 06-modules / Q03
   ============================================================= */

// ---- QUESTION ----
// What is a default export and how is importing it different from a named export?

// ---- EXPLANATION ----
// A module may mark one value as "export default". It is the module's single
// main thing, and the importer chooses any name for it, no braces required.
// It exists so a file whose whole purpose is one function or one class reads
// nicely: "import greetPerson from './greeter.mjs'".
// Trap: the default is stored under the key "default" in the module namespace,
// so a dynamic import gives you moduleObject.default, not the function itself.

// ---- CODE ----
// Static form: import greetPerson from "./greeter.mjs";

(async function main() {
  const greeterModule = await import("./greeter.mjs");

  console.log("namespace keys ->", Object.keys(greeterModule).sort().join(", "));
  console.log("typeof greeterModule.default ->", typeof greeterModule.default);

  const greetPerson = greeterModule.default;
  console.log(greetPerson("Riya"));

  // The importer picks the name freely - the default export has no fixed name.
  const { default: sayHello } = await import("./greeter.mjs");
  console.log(sayHello("Arjun"));
})();

// ---- OUTPUT ----
// namespace keys -> default, defaultGreetingLanguage
// typeof greeterModule.default -> function
// Hello, Riya!
// Hello, Arjun!

// ---- ANSWER ----
// A default export is the module's one unnamed main value; the importer names it
// freely, and with dynamic import() you read it from the "default" key.
