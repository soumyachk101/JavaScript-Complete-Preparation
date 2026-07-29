/* =============================================================
   08-Strings / 01-string-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// Is there any real difference between a string written with single quotes and one written with double quotes?

// ---- BEKKHA (Bangla) ----
// JavaScript-e 'single' ar "double" quote-er kono behaviour difference nei,
// duitai ekdom same string value banay, same type deye.
// Choice ta shudhu code style-er byapar, engine-er kachhe eki jinis.
// Trap holo: onek beginner bhabe double quote alada kono special type,
// kintu === diye milale duitai exactly equal proman hoy.

// ---- CODE ----
const singleQuotedName = 'Soumya';
const doubleQuotedName = "Soumya";

console.log("singleQuotedName ->", singleQuotedName);
console.log("doubleQuotedName ->", doubleQuotedName);
console.log("typeof singleQuotedName ->", typeof singleQuotedName);
console.log("typeof doubleQuotedName ->", typeof doubleQuotedName);
console.log("duitai equal? ->", singleQuotedName === doubleQuotedName);

// ---- OUTPUT ----
// singleQuotedName -> Soumya
// doubleQuotedName -> Soumya
// typeof singleQuotedName -> string
// typeof doubleQuotedName -> string
// duitai equal? -> true

// ---- UTTOR (short answer) ----
// Kono difference nei, duitai same string. Shudhu style-er pochondo.
