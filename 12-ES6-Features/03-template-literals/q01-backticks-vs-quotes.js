/* =============================================================
   12-ES6-Features / 03-template-literals / Q01
   ============================================================= */

// ---- QUESTION ----
// What makes a backtick string different from a single-quoted or double-quoted
// string in JavaScript?

// ---- EXPLANATION ----
// All three forms build the exact same kind of value: a primitive string.
// Backticks add two abilities that quotes do not have - they can hold real line
// breaks and they can interpolate expressions with the ${...} placeholder.
// ES6 added them because building strings with quotes plus + was noisy and
// error prone.
// The common trap is expecting "${name}" inside quotes to interpolate; inside
// quotes those characters stay literal text.

// ---- CODE ----
const singleQuoted = 'plain string';
const doubleQuoted = "plain string";
const backtickString = `plain string`;

console.log("typeof backtickString:", typeof backtickString);
console.log("all three are equal:", singleQuoted === doubleQuoted && doubleQuoted === backtickString);
console.log("length is the same:", backtickString.length);

const cityName = "Kolkata";
console.log("quotes stay literal :", "Hello ${cityName}");
console.log("backticks interpolate:", `Hello ${cityName}`);

// ---- OUTPUT ----
// typeof backtickString: string
// all three are equal: true
// length is the same: 12
// quotes stay literal : Hello ${cityName}
// backticks interpolate: Hello Kolkata

// ---- ANSWER ----
// Backticks produce an ordinary string too, but only they support ${...}
// interpolation and real multi-line text.
