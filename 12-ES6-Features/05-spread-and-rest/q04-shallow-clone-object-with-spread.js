/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you shallow-clone a plain object with the spread operator?

// ---- EXPLANATION ----
// { ...source } copies source's own enumerable properties into a brand-new
// object literal, the same way [...source] builds a new array. The result is
// a different object reference, so reassigning a top-level property on the
// clone does not touch the original. It replaces the older
// Object.assign({}, source) idiom with shorter syntax.
// The trap: "shallow" means only the top level is copied - covered in Q16.

// ---- CODE ----
const sourceConfig = { host: "localhost", port: 3000 };
const clonedConfig = { ...sourceConfig };

console.log("clonedConfig is a new object?", clonedConfig !== sourceConfig);
console.log("same values?", JSON.stringify(clonedConfig) === JSON.stringify(sourceConfig));

clonedConfig.port = 4000;

console.log("sourceConfig:", sourceConfig);
console.log("clonedConfig:", clonedConfig);

// ---- OUTPUT ----
// clonedConfig is a new object? true
// same values? true
// sourceConfig: { host: 'localhost', port: 3000 }
// clonedConfig: { host: 'localhost', port: 4000 }

// ---- ANSWER ----
// { ...source } builds a new object with source's own properties copied in;
// it is a modern, shorter replacement for Object.assign({}, source).
